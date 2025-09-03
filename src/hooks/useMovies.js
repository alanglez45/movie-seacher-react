import { useState } from "react";
import { searchMovies } from "../services/movies";
import { useMemo } from "react";
import { useCallback } from "react";

export function useMovies({ search, sort }) {

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false)


    // Calar con el useEffect de App.jsx para ver que se crea la función en cada render
    // solucion: useCallback o useMemo
    /*  const getMovies = async () => {
         setLoading(true)
         try {
             const newMovies = await searchMovies({ search });
             console.log(newMovies)
 
             if (newMovies === null) return
 
             if (!newMovies) setMovies([]);
             else setMovies(newMovies);
         } catch (error) {
             console.log(error.message)
         } finally {
            setLoading(false) // Desactiva el loader cuando termina
        }
     } */


    // pasarle como parametro search para no depender de search y se ejecute
    // cada vez que se escriba en el input 
    const getMovies = useCallback(async (search) => {
        setLoading(true)
        try {
            const newMovies = await searchMovies({ search });

            if (newMovies === null) return

            if (!newMovies) setMovies([]);
            else setMovies(newMovies);
        } catch (error) {
            console.log(error.message)
        } finally {
            setLoading(false) // Desactiva el loader cuando termina
        }
    }, []); // sin dependencias, solo se creará una vez la función

    /* const getMovies = useMemo(() => {
        return async (search) => {
            setLoading(true)
            try {
                const newMovies = await searchMovies({ search });

                if (newMovies === null) return

                if (!newMovies) setMovies([]);
                else setMovies(newMovies);
            } catch (error) {
                console.log(error.message)
            } finally {
            setLoading(false) // Desactiva el loader cuando termina
            }
        }
    }, []) */


    // cada vez que la busqueda (search) o sort cambien se va a crear una nueva funcion
    // para evitarlo se debe de usar useMemo
    /*
    // se ejecuta cada vez que se escribe en el input
    const getSortedMovies = () => {
        console.log('getSortedMovies') 
        const sortedMovies = sort
            ? [...movies].sort((a, b) => a.title.localeCompare(b.title))
            : movies;

        return sortedMovies
    }*/

    // esto evita que se cree la funcion o el valor calculado en cada render
    // solo se crea cuando las dependencias sort y movies cambian
    const sortedMovies = useMemo(() => {
        console.log('usememo')
        return sort
            ? [...movies].sort((a, b) => a.title.localeCompare(b.title))
            : movies
    }, [sort, movies]);


    return { movies: /* getSortedMovies() */ sortedMovies, getMovies, loading }
}
