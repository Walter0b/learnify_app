import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { courseService } from "../../services/api";
import type { Course } from "../../types/course";
import type { RootState } from "../store";

interface CoursesState {
    courses: Course[];
    courseDetails: Record<number, Course>;
    selectedCourse: Course | null;
    loading: boolean;
    error: string | null;
    lastFetch: number | null;
    lastFetchDetails: Record<number, number>;
    cacheTimeout: number;
}

const initialState: CoursesState = {
    courses: [],
    courseDetails: {},
    selectedCourse: null,
    loading: false,
    error: null,
    lastFetch: null,
    lastFetchDetails: {},
    cacheTimeout: 5 * 60 * 1000,
};

interface FetchCoursesParams {
    forceRefresh?: boolean;
    bypassOffline?: boolean;
}


const isCacheValid = (lastFetch: number | null, cacheTimeout: number): boolean => {
    return lastFetch !== null && Date.now() - lastFetch < cacheTimeout;
};

export const fetchCourses = createAsyncThunk<
    { courses: Course[]; fromCache: boolean },
    FetchCoursesParams | undefined,
    { state: RootState; rejectValue: string }
>(
    "courses/fetchCourses",
    async (params = {}, { getState, rejectWithValue }) => {
        const { forceRefresh = false, bypassOffline = false } = params;

        try {
            const state = getState();
            const { lastFetch, cacheTimeout, courses } = state.courses;
            const { isOnline } = state.offline;


            if (!bypassOffline && !isOnline && courses.length > 0) {
                return { courses, fromCache: true };
            }


            if (!forceRefresh && isCacheValid(lastFetch, cacheTimeout) && courses.length > 0) {
                return { courses, fromCache: true };
            }


            const data = await courseService.getAll();
            return { courses: data, fromCache: false };
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to fetch courses";
            return rejectWithValue(message);
        }
    }
);

export const fetchCourseById = createAsyncThunk<
    { course: Course; fromCache: boolean },
    number,
    { state: RootState; rejectValue: string }
>(
    "courses/fetchCourseById",
    async (id, { getState, rejectWithValue }) => {
        try {
            const state = getState();
            const { courseDetails, lastFetchDetails, cacheTimeout } = state.courses;
            const { isOnline } = state.offline;


            if (!isOnline && courseDetails[id]) {
                return { course: courseDetails[id], fromCache: true };
            }


            const lastFetch = lastFetchDetails[id];
            if (isCacheValid(lastFetch, cacheTimeout) && courseDetails[id]) {
                return { course: courseDetails[id], fromCache: true };
            }


            const data = await courseService.getById(id);
            return { course: data, fromCache: false };
        } catch (err) {
            const message = err instanceof Error
                ? err.message
                : "Failed to fetch course";
            return rejectWithValue(message);
        }
    }
);

const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSelectedCourse: (state) => {
            state.selectedCourse = null;
        },
        invalidateCache: (state) => {
            state.lastFetch = null;
            state.lastFetchDetails = {};
        },

        updateCourse: (state, action: PayloadAction<Course>) => {
            const course = action.payload;
            const index = state.courses.findIndex((c) => c.id === course.id);
            if (index !== -1) {
                state.courses[index] = course;
            }
            state.courseDetails[course.id] = course;
        },
    },
    extraReducers: (builder) => {
        builder

            .addCase(fetchCourses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.loading = false;
                state.courses = action.payload.courses;

                if (!action.payload.fromCache) {
                    state.lastFetch = Date.now();
                }
            })
            .addCase(fetchCourses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? "An unknown error occurred";
            })


            .addCase(fetchCourseById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCourseById.fulfilled, (state, action) => {
                state.loading = false;
                const { course, fromCache } = action.payload;

                state.selectedCourse = course;
                state.courseDetails[course.id] = course;

                if (!fromCache) {
                    state.lastFetchDetails[course.id] = Date.now();
                }


                const index = state.courses.findIndex((c) => c.id === course.id);
                if (index !== -1) {
                    state.courses[index] = course;
                }
            })
            .addCase(fetchCourseById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? "An unknown error occurred";
            });
    },
});

export const { clearError, clearSelectedCourse, invalidateCache, updateCourse } =
    coursesSlice.actions;

export default coursesSlice.reducer;


export const selectAllCourses = (state: RootState) => state.courses.courses;
export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectSelectedCourse = (state: RootState) => state.courses.selectedCourse;

export const selectCourseById = (state: RootState, courseId: number) =>
    state.courses.courseDetails[courseId] ||
    state.courses.courses.find((c) => c.id === courseId);