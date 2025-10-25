
import { useState, useEffect } from 'react';
import { lessonService, handleApiError } from '../services/api';
import type { Lesson } from '../types/lesson';

export const useLessons = (courseId?: number) => {
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                setLoading(true);
                const data = courseId
                    ? await lessonService.getByCourseId(courseId)
                    : await lessonService.getAll();
                setLessons(data);
                setError(null);
            } catch (err) {
                setError(handleApiError(err));
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, [courseId]);

    return { lessons, loading, error };
};