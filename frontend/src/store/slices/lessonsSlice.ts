/* eslint-disable @typescript-eslint/no-explicit-any */


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { lessonService } from '../../services/api';
import type { Lesson } from '../../types/lesson';
import type { RootState } from '../store';

interface LessonsState {
    lessons: Lesson[];
    selectedLesson: Lesson | null;
    lessonsByCourse: Record<number, Lesson[]>;
    loading: boolean;
    error: string | null;
    lastFetchByCourse: Record<number, number>;
    cacheTimeout: number;
}

const initialState: LessonsState = {
    lessons: [],
    selectedLesson: null,
    lessonsByCourse: {},
    loading: false,
    error: null,
    lastFetchByCourse: {},
    cacheTimeout: 5 * 60 * 1000,
};

export const fetchLessonsByCourse = createAsyncThunk(
    'lessons/fetchByCourse',
    async (
        { courseId, forceRefresh = false }: { courseId: number; forceRefresh?: boolean },
        { getState, rejectWithValue }
    ) => {
        try {
            const state = getState() as RootState;
            const { lastFetchByCourse, cacheTimeout, lessonsByCourse } = state.lessons;
            const isOnline = state.offline.isOnline;


            if (!isOnline && lessonsByCourse[courseId]) {
                return { courseId, lessons: lessonsByCourse[courseId], fromCache: true };
            }

            const lastFetch = lastFetchByCourse[courseId];
            if (
                !forceRefresh &&
                lastFetch &&
                Date.now() - lastFetch < cacheTimeout &&
                lessonsByCourse[courseId]
            ) {
                return { courseId, lessons: lessonsByCourse[courseId], fromCache: true };
            }

            const data = await lessonService.getByCourseId(courseId);
            return { courseId, lessons: data, fromCache: false };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch lessons');
        }
    }
);

export const fetchLessonById = createAsyncThunk(
    'lessons/fetchById',
    async (id: number, { getState, rejectWithValue }) => {
        try {
            const state = getState() as RootState;
            const isOnline = state.offline.isOnline;


            for (const lessons of Object.values(state.lessons.lessonsByCourse)) {
                const cached = lessons.find(l => l.id === id);
                if (cached && !isOnline) {
                    return { lesson: cached, fromCache: true };
                }
            }

            const data = await lessonService.getById(id);
            return { lesson: data, fromCache: false };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch lesson');
        }
    }
);

const lessonsSlice = createSlice({
    name: 'lessons',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSelectedLesson: (state) => {
            state.selectedLesson = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLessonsByCourse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLessonsByCourse.fulfilled, (state, action) => {
                state.loading = false;
                const { courseId, lessons, fromCache } = action.payload;
                state.lessonsByCourse[courseId] = lessons;
                if (!fromCache) {
                    state.lastFetchByCourse[courseId] = Date.now();
                }
            })
            .addCase(fetchLessonsByCourse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchLessonById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLessonById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedLesson = action.payload.lesson;
            })
            .addCase(fetchLessonById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, clearSelectedLesson } = lessonsSlice.actions;
export default lessonsSlice.reducer;