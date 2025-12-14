import React, { useState } from 'react'
import useFetch from '../hooks/useFetch'
import Card from '../components/card'
import CardSkeleton from '../components/CardSkeleton'
import Pagination from '../components/Pagination'

const MovieList = ({ apipath }) => {

  const [currentPage, setCurrentPage] = useState(1);
  const { data: movies, loading, totalPages } = useFetch(apipath, currentPage);

  console.log(movies);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <main className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <section className='max-w-7xl mx-auto py-8 px-4'>
        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
          {loading ? (
            // Show 10 skeleton cards while loading
            Array(10).fill(0).map((_, index) => <CardSkeleton key={index} />)
          ) : (
            movies.map(movie => <Card movie={movie} key={movie.id} />)
          )}
        </div>

        {/* Pagination Controls */}
        {!loading && movies.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </section>
    </main>
  )
}

export default MovieList;