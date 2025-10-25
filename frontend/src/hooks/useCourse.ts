
import { useState, useEffect } from 'react';
import { courseService, handleApiError } from '../services/api';
import type { Course } from '../types/course';

export const useCourse = (id: number) => {
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true);
                const data = await courseService.getById(id);
                setCourse(data);
                setError(null);
            } catch (err) {
                setError(handleApiError(err));
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCourse();
        }
    }, [id]);

    return { course, loading, error };
};

