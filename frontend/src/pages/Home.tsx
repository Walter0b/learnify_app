import React, { useEffect, useCallback, useMemo } from 'react';
import Button from '../components/Button';
import { CourseList } from '../components/CourseList';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
    fetchCourses,
    selectAllCourses,
    selectCoursesError,
    selectCoursesLoading,

} from '../store/slices/coursesSlice';
import type { Course } from '../types/course';

export const Home: React.FC = () => {
    const dispatch = useAppDispatch();


    const courses = useAppSelector(selectAllCourses);
    const loading = useAppSelector(selectCoursesLoading);
    const error = useAppSelector(selectCoursesError);

    useEffect(() => {

        dispatch(fetchCourses());
    }, [dispatch]);

    const handleRefresh = useCallback(() => {

        dispatch(fetchCourses({ forceRefresh: true }));
    }, [dispatch]);


    const courseCount = useMemo(() => courses.length, [courses.length]);

    if (loading && courses.length === 0) {
        return <LoadingSpinner message="Loading courses..." />;
    }

    if (error && courses.length === 0) {
        return <ErrorMessage message={error} retry={handleRefresh} />;
    }

    return (
        <div className="animate-fade-in">
            <section className="mb-12 text-center py-12 px-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl">
                <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Welcome to Learnify
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                    Discover thousands of courses and start your learning journey today
                </p>
                <div className="flex gap-4 justify-center">
                    <Button variant="primary">Get Started</Button>
                    <Button variant="outline">Browse Courses</Button>
                </div>
            </section>

            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Popular Courses
                    </h2>
                    <Button
                        variant="secondary"
                        onClick={handleRefresh}

                    >
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </Button>
                </div>

                {error && courses.length > 0 && (
                    <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <p className="text-yellow-800 dark:text-yellow-200">
                            {error} - Showing cached data
                        </p>
                    </div>
                )}

                {courseCount === 0 ? (
                    <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                        No courses available at the moment.
                    </div>
                ) : (
                    <CourseGrid courses={courses} />
                )}
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <StatCard
                    value={`${courseCount}+`}
                    label="Courses Available"
                    color="blue"
                />
                <StatCard
                    value="10K+"
                    label="Active Students"
                    color="purple"
                />
                <StatCard
                    value="50+"
                    label="Expert Instructors"
                    color="pink"
                />
            </section>
        </div>
    );
};


const CourseGrid = React.memo<{ courses: Course[] }>(({ courses }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
            <CourseList key={course.id} course={course} />
        ))}
    </div>
));

CourseGrid.displayName = 'CourseGrid';


interface StatCardProps {
    value: string;
    label: string;
    color: 'blue' | 'purple' | 'pink';
}

const StatCard: React.FC<StatCardProps> = ({ value, label, color }) => {
    const colorClasses = {
        blue: 'text-blue-600 dark:text-blue-400',
        purple: 'text-purple-600 dark:text-purple-400',
        pink: 'text-pink-600 dark:text-pink-400',
    };

    return (
        <div className="card text-center">
            <div className={`text-4xl font-bold ${colorClasses[color]} mb-2`}>
                {value}
            </div>
            <div className="text-gray-600 dark:text-gray-400">{label}</div>
        </div>
    );
};