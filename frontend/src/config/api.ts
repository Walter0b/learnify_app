export const API_BASE_URL =
    (import.meta.env.VITE_REACT_APP_API_URL as string) || 'http://127.0.0.1:5000/api';

export const API_ENDPOINTS = {
    COURSES: '/courses',
    COURSE_BY_ID: (id: number) => `/courses/${id}`,

    LESSONS: '/lessons',
    LESSON_BY_ID: (id: number) => `/lessons/${id}`,
    LESSONS_BY_COURSE: (courseId: number) => `/courses/${courseId}/lessons`,

    USER_PROGRESS: '/user/progress',
    MARK_COMPLETE: (lessonId: number) => `/lessons/${lessonId}/complete`,
};
