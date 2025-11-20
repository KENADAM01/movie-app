import React from 'react'
import useFetch from '../hooks/useFetch'
import Card from '../components/card'

const MovieList = ({ apipath }) => {

  const { data: movies } = useFetch(apipath);

  console.log(movies);

  return (
    <main className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <section className='max-w-7xl mx-auto py-8 px-4'>
        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
          {movies.map(movie => <Card movie={movie} key={movie.id} />)}
        </div>
      </section>
    </main>
  )
}

export default MovieList;