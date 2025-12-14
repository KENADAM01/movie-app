import React from 'react'

const LoadingSkeleton = () => {
    return (
        <div className='flex flex-col md:flex-row gap-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto animate-pulse'>
            {/* Left Side - Poster Skeleton */}
            <div className='md:w-2/5 flex-shrink-0 bg-gray-300 dark:bg-gray-700 min-h-[500px]'>
            </div>

            {/* Right Side - Details Skeleton */}
            <div className='md:w-3/5 p-8 flex flex-col justify-center'>
                {/* Title Skeleton */}
                <div className='h-10 bg-gray-300 dark:bg-gray-700 rounded-lg mb-4 w-3/4'></div>

                {/* Rating and Date Skeleton */}
                <div className='flex items-center gap-4 mb-6'>
                    <div className='h-8 w-20 bg-gray-300 dark:bg-gray-700 rounded-lg'></div>
                    <div className='h-6 w-px bg-gray-300 dark:bg-gray-600'></div>
                    <div className='h-8 w-32 bg-gray-300 dark:bg-gray-700 rounded-lg'></div>
                </div>

                {/* Overview Title Skeleton */}
                <div className='mb-3'>
                    <div className='h-7 w-32 bg-gray-300 dark:bg-gray-700 rounded-lg'></div>
                </div>

                {/* Overview Text Skeleton */}
                <div className='mb-6 space-y-3'>
                    <div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-full'></div>
                    <div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-full'></div>
                    <div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-4/5'></div>
                    <div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4'></div>
                </div>

                {/* Genres Skeleton */}
                <div className='flex flex-wrap gap-2'>
                    <div className='h-9 w-24 bg-gray-300 dark:bg-gray-700 rounded-full'></div>
                    <div className='h-9 w-28 bg-gray-300 dark:bg-gray-700 rounded-full'></div>
                    <div className='h-9 w-20 bg-gray-300 dark:bg-gray-700 rounded-full'></div>
                </div>
            </div>
        </div>
    )
}

export default LoadingSkeleton
