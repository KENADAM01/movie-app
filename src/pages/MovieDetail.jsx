import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import Movie from '../components/movie'

const MovieDetail = () => {
  const { id } = useParams();
  const { data: movie } = useFetch(`movie/${id}`);

  return (
      <section className='min-h-screen bg-gray-50 dark:bg-gray-900 py-12'>
        <div className='max-w-7xl mx-auto px-4'>
          {movie && <Movie movie={movie} />}
        </div>
      </section>
  )
}

export default MovieDetail