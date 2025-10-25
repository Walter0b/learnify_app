
import React from 'react';

interface ErrorMessageProps {
    message: string;
    retry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, retry }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] px-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md">
                <div className="flex items-center mb-4">
                    <svg className="w-6 h-6 text-red-600 dark:text-red-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-red-900 dark:text-red-200">Error</h3>
                </div>
                <p className="text-red-700 dark:text-red-300 mb-4">{message}</p>
                {retry && (
                    <button
                        onClick={retry}
                        className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                        Try Again
                    </button>
                )}
            </div>
        </div>
    );
};

export default ErrorMessage;