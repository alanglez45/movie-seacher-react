const API_KEY = 'f73e38c8';

export async function searchMovies({ search }) {
    try {
        if (search === '') return null;
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`;

        const response = await fetch(url);
        const data = await response.json();

        const movies = data.Search;

        const mappedMovies = movies?.map(movie => ({
            id: movie.imdbID,
            title: movie.Title,
            year: movie.Year,
            image: movie.Poster
        }));
        return mappedMovies
    } catch (e) {
        throw new Error('Error searching movies');
    }

}