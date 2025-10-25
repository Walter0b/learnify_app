
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface ApiError {
    message: string;
    code?: string;
    details?: unknown;
}

export interface CourseResponse {
    id: number;
    title: string;
    description: {
        intro: string;
        scope: string[];
    };
    difficulty: string;
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
}

// Lesson API Types
export interface LessonResponse {
    id: number;
    title: string;
    content: string;
    courseId: number;
    difficulty: string;
    imageUrl: string;
    order: number;
    duration?: number;
    createdAt: string;
}