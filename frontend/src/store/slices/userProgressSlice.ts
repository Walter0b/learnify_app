/* eslint-disable @typescript-eslint/no-explicit-any */


import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { lessonService } from '../../services/api';
import type { RootState } from '../store';

interface LessonProgress {
    completed: boolean;
    completedAt?: string;
    timeSpent?: number;
}

interface UserProgressState {
    completedLessons: number[];
    lessonProgress: Record<number, LessonProgress>;
    pendingCompletions: number[];
    loading: boolean;
    error: string | null;
}

const initialState: UserProgressState = {
    completedLessons: [],
    lessonProgress: {},
    pendingCompletions: [],
    loading: false,
    error: null,
};



export const markLessonComplete = createAsyncThunk(
    'userProgress/markComplete',
    async (lessonId: number, { getState, rejectWithValue }) => {
        try {
            const state = getState() as RootState;
            const isOnline = state.offline.isOnline;


            if (!isOnline) {
                return {
                    lessonId,
                    completedAt: new Date().toISOString(),
                    offline: true,
                };
            }

            await lessonService.markComplete(lessonId);
            return {
                lessonId,
                completedAt: new Date().toISOString(),
                offline: false,
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to mark complete');
        }
    }
);

const userProgressSlice = createSlice({
    name: 'userProgress',
    initialState,
    reducers: {

        markLessonCompleteOptimistic: (state, action: PayloadAction<number>) => {
            const lessonId = action.payload;
            if (!state.completedLessons.includes(lessonId)) {
                state.completedLessons.push(lessonId);
                state.pendingCompletions.push(lessonId);
            }
            state.lessonProgress[lessonId] = {
                completed: true,
                completedAt: new Date().toISOString(),
            };
        },

        unmarkLessonComplete: (state, action: PayloadAction<number>) => {
            const lessonId = action.payload;
            state.completedLessons = state.completedLessons.filter(id => id !== lessonId);
            state.pendingCompletions = state.pendingCompletions.filter(id => id !== lessonId);
            if (state.lessonProgress[lessonId]) {
                state.lessonProgress[lessonId].completed = false;
            }
        },

        updateTimeSpent: (state, action: PayloadAction<{ lessonId: number; seconds: number }>) => {
            const { lessonId, seconds } = action.payload;
            if (!state.lessonProgress[lessonId]) {
                state.lessonProgress[lessonId] = { completed: false };
            }
            state.lessonProgress[lessonId].timeSpent =
                (state.lessonProgress[lessonId].timeSpent || 0) + seconds;
        },

        clearProgress: (state) => {
            state.completedLessons = [];
            state.lessonProgress = {};
            state.pendingCompletions = [];
        },

        clearError: (state) => {
            state.error = null;
        },


        syncPendingCompletions: (state) => {
            state.pendingCompletions = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(markLessonComplete.pending, (state) => {

                state.loading = true;
            })
            .addCase(markLessonComplete.fulfilled, (state, action) => {
                state.loading = false;
                const { lessonId, offline } = action.payload;

                if (!offline) {

                    state.pendingCompletions = state.pendingCompletions.filter(id => id !== lessonId);
                }
            })
            .addCase(markLessonComplete.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;

                const lessonId = action.meta.arg;
                state.completedLessons = state.completedLessons.filter(id => id !== lessonId);
                state.pendingCompletions = state.pendingCompletions.filter(id => id !== lessonId);
            });
    },
});

export const {
    markLessonCompleteOptimistic,
    unmarkLessonComplete,
    updateTimeSpent,
    clearProgress,
    clearError,
    syncPendingCompletions,
} = userProgressSlice.actions;

export default userProgressSlice.reducer;



export const selectIsLessonComplete = (state: RootState, lessonId: number) =>
    state.userProgress.completedLessons.includes(lessonId);

export const selectCompletionPercentage = (state: RootState, courseId: number) => {
    const lessons = state.lessons.lessonsByCourse[courseId];
    if (!lessons || lessons.length === 0) return 0;

    const completedCount = lessons.filter(lesson =>
        state.userProgress.completedLessons.includes(lesson.id)
    ).length;

    return Math.round((completedCount / lessons.length) * 100);
};

export const selectCourseProgress = (state: RootState, courseId: number) => {
    const lessons = state.lessons.lessonsByCourse[courseId];
    if (!lessons) return { total: 0, completed: 0, percentage: 0 };

    const completed = lessons.filter(lesson =>
        state.userProgress.completedLessons.includes(lesson.id)
    ).length;

    return {
        total: lessons.length,
        completed,
        percentage: Math.round((completed / lessons.length) * 100),
    };
};