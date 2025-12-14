import React from 'react'

const CardSkeleton = () => {
    return (
        <div className='bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg h-full flex flex-col animate-pulse'>
            {/* Poster Skeleton */}
            <div className='relative overflow-hidden aspect-[2/3] bg-gray-300 dark:bg-gray-700'>
            </div>

            {/* Details Skeleton */}
            <div className='p-4 flex flex-col flex-grow'>
                {/* Title Skeleton */}
                <div className='h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2 w-4/5'></div>
                <div className='h-6 bg-gray-300 dark:bg-gray-700 rounded mb-3 w-3/5'></div>

                {/* Overview Skeleton */}
                <div className='space-y-2 mb-3 flex-grow'>
                    <div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-full'></div>
                    <div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-full'></div>
                    <div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/5'></div>
                </div>

                {/* Release Date Skeleton */}
                <div className='flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-gray-700'>
                    <div className='h-5 w-28 bg-gray-300 dark:bg-gray-700 rounded'></div>
                </div>
            </div>
        </div>
    )
}

export default CardSkeleton
