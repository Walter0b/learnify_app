import axiosInstance from "./axiosInstance";
import { API_ENDPOINTS } from "../config/api";
import type { ApiResponse, PaginatedResponse } from "../types/api";
import type { Course } from "../types/course";
import type { Lesson } from "../types/lesson";
import axios from "axios";

export const courseService = {
    getAll: async (): Promise<Course[]> => {
        const response = await axiosInstance.get<ApiResponse<Course[]>>(
            API_ENDPOINTS.COURSES
        );
        return response.data as unknown as Course[];
    },

    getById: async (id: number): Promise<Course> => {
        const response = await axiosInstance.get<ApiResponse<Course>>(
            API_ENDPOINTS.COURSE_BY_ID(id)
        );
        return response.data as unknown as Course;
    },

    getPaginated: async (
        page = 1,
        pageSize = 10
    ): Promise<PaginatedResponse<Course>> => {
        const response = await axiosInstance.get<PaginatedResponse<Course>>(
            API_ENDPOINTS.COURSES,
            { params: { page, pageSize } }
        );
        return response.data;
    },
};

export const lessonService = {
    getAll: async (): Promise<Lesson[]> => {
        const response = await axiosInstance.get<ApiResponse<Lesson[]>>(
            API_ENDPOINTS.LESSONS
        );
        return response.data as unknown as Lesson[];
    },

    getById: async (id: number): Promise<Lesson> => {
        const response = await axiosInstance.get<ApiResponse<Lesson>>(
            API_ENDPOINTS.LESSON_BY_ID(id)
        );
        return response.data as unknown as Lesson;
    },

    getByCourseId: async (courseId: number): Promise<Lesson[]> => {
        const response = await axiosInstance.get<ApiResponse<Lesson[]>>(
            API_ENDPOINTS.LESSONS_BY_COURSE(courseId)
        );
        return response.data as unknown as Lesson[];
    },

    markComplete: async (lessonId: number): Promise<void> => {
        await axiosInstance.post(API_ENDPOINTS.MARK_COMPLETE(lessonId));
    },
};

export const handleApiError = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        return (
            error.response?.data?.message || error.message || "An error occurred"
        );
    }
    return "An unexpected error occurred";
};
