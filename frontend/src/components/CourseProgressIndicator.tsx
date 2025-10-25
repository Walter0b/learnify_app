
import React from 'react';
import { useAppSelector } from '../store/hooks';
import { selectCourseProgress } from '../store/slices/userProgressSlice';

interface CourseProgressIndicatorProps {
    courseId: number;
    variant?: 'compact' | 'detailed';
}

export const CourseProgressIndicator: React.FC<CourseProgressIndicatorProps> = ({
    courseId,
    variant = 'compact',
}) => {
    const progress = useAppSelector((state) => selectCourseProgress(state, courseId));

    if (variant === 'compact') {
        return (
            <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 ease-out"
                        style={{ width: `${progress.percentage}%` }}
                    />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[3rem]">
                    {progress.percentage}%
                </span>
            </div>
        );
    }

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Course Progress
                    </h3>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {progress.percentage}%
                    </span>
                </div>

                <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-3">
                    <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out rounded-full"
                        style={{ width: `${progress.percentage}%` }}
                    >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>
                        {progress.completed} of {progress.total} lessons completed
                    </span>
                    {progress.completed === progress.total && progress.total > 0 && (
                        <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Complete!
                        </span>
                    )}
                </div>
            </div >
        </>

    );
};

export const ProgressBadge: React.FC<{ courseId: number }> = ({ courseId }) => {
    const progress = useAppSelector((state) => selectCourseProgress(state, courseId));

    if (progress.total === 0) return null;

    return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-full">
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-300"
                    style={{ width: `${progress.percentage}%` }}
                />
            </div>
            <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
                {progress.percentage}%
            </span>
        </div>
    );
};