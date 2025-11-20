import React from 'react'

const Movie = ({ movie }) => {
    return (
        <div className='flex flex-col md:flex-row gap-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto'>
            {/* Left Side - Movie Poster */}
            <div className='md:w-2/5 flex-shrink-0'>
                <img
                    className='w-full h-full object-cover min-h-[500px]'
                    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                    alt={movie.title}
                />
            </div>

            {/* Right Side - Movie Details */}
            <div className='md:w-3/5 p-8 flex flex-col justify-center'>
                <h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-4'>
                    {movie.title}
                </h1>

                <div className='flex items-center gap-4 mb-6'>
                    <div className='flex items-center gap-2'>
                        <span className='text-yellow-500 text-2xl'>⭐</span>
                        <span className='text-xl font-semibold text-gray-900 dark:text-white'>
                            {movie.vote_average?.toFixed(1)}
                        </span>
                        <span className='text-gray-500 dark:text-gray-400'>/10</span>
                    </div>

                    <div className='h-6 w-px bg-gray-300 dark:bg-gray-600'></div>

                    <div className='flex items-center gap-2'>
                        <span className='text-gray-600 dark:text-gray-300'>📅</span>
                        <span className='text-gray-700 dark:text-gray-300 font-medium'>
                            {movie.release_date}
                        </span>
                    </div>
                </div>

                <div className='mb-6'>
                    <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-3'>
                        Overview
                    </h2>
                    <p className='text-gray-700 dark:text-gray-300 leading-relaxed text-lg'>
                        {movie.overview}
                    </p>
                </div>

                {movie.genres && movie.genres.length > 0 && (
                    <div className='flex flex-wrap gap-2'>
                        {movie.genres.map((genre) => (
                            <span
                                key={genre.id}
                                className='px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium'
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Movie