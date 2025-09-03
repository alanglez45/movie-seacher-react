import { useEffect, useState } from "react"

export function useSearch() {
    const [search, updateSearch] = useState('')
    const [error, setError] = useState(null)
    const [isTouched, setIsTouched] = useState(false);

    useEffect(() => {
        if (!isTouched) return // Evita validaciones antes de escribir


        if (search === '') {
            setError('No se puede buscar una película vacía')
            return
        }

        if (search.match(/^\d+$/)) {
            setError('No se puede buscar una película con un número')
            return
        }

        if (search.length < 3) {
            setError('La búsqueda debe tener al menos 3 caracteres')
            return
        }

        setError(null)
    }, [search])

    const handleUpdateSearch = (newSearch) => {
        setIsTouched(true) // Marca que el usuario comenzó a escribir
        updateSearch(newSearch)
    }

    return { search, handleUpdateSearch, error }
}