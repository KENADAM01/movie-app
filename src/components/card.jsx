import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`}>
            <div className='group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 h-full flex flex-col'>
                {/* Movie Poster */}
                <div className='relative overflow-hidden aspect-[2/3]'>
                    <img
                        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                        alt={movie.title}
                        className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                    />
                    {/* Rating Badge */}
                    <div className='absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5'>
                        <span className='text-yellow-400 text-sm'>⭐</span>
                        <span className='text-white font-semibold text-sm'>
                            {movie.vote_average?.toFixed(1)}
                        </span>
                    </div>
                </div>

                {/* Movie Details */}
                <div className='p-4 flex flex-col flex-grow'>
                    {/* Title */}
                    <h2 className='text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 min-h-[3.5rem]'>
                        {movie.title}
                    </h2>

                    {/* Overview */}
                    <p className='text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-3 flex-grow'>
                        {movie.overview}
                    </p>

                    {/* Release Date */}
                    <div className='flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-gray-700'>
                        <span className='text-gray-500 dark:text-gray-400 text-xs'>📅</span>
                        <span className='text-sm text-gray-700 dark:text-gray-300 font-medium'>
                            {movie.release_date}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default Card