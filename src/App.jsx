import { useEffect, useState } from 'react';
import ListOfMovies from './components/ListOfMovies';
import { useMovies } from './hooks/useMovies';
import { useSearch } from './hooks/useSearch';
import responseMovies from './mocks/with-results.json';

function App() {
  // const moviesMock = responseMovies.Search;
  // const hasMovies = movies?.length > 0;

  const [lastSearch, setLastSearch] = useState('');
  const [sort, setSort] = useState(false);

  const { search, handleUpdateSearch, error } = useSearch();
  const { movies, getMovies, loading } = useMovies({ search, sort });


  useEffect(() => {
    console.log('getmovies ejecutandose')
  }, [getMovies])


  const handlechange = (event) => {
    const newSearch = event.target.value;
    handleUpdateSearch(newSearch);
  }

  const handleSort = () => {
    setSort(!sort);
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    // Evitar búsqueda si el término es el mismo que la última búsqueda
    if (search === lastSearch) {
      console.log('Misma búsqueda, no se realiza la solicitud.');
      return;
    }
    getMovies(search);
    setLastSearch(search);
  }

  return (
    <div className="page">
      <h1>Buscador de peliculas</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Star Wars, Avengers, The matrix..."
          name='query'
          value={search}
          onChange={handlechange}
        />
        <div className='field'>
          <label htmlFor="sort">Sort</label>
          <input
            id='sort'
            type="checkbox"
            onChange={handleSort}
            checked={sort}
          />
        </div>
        <button type="submit">Buscar</button>
      </form>

      {
        error &&
        <p className='error'>{error}</p>
      }

      <main>
        {/* {
          hasMovies ?
            <ListOfMovies movies={movies} />
            : (
              <p>No results</p>
            )
        } */}

        {
          loading ? (
            // <p className="loading">Cargando películas...</p>
            <div className="spinner"></div>
          ) :
            movies.length > 0 ?
              <ListOfMovies movies={movies} />
              : (
                lastSearch && <p className='no-results'>No results</p>
              )
        }
      </main>


    </div>
  )
}

export default App
