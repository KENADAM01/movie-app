import { useState, useEffect } from "react";
import { options } from "../uilits/options";

const useFetch = (apipath, page = 1) => {

    const [data, setdata] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {

        async function fecthMovies() {
            try {
                setLoading(true);
                const separator = apipath.includes('?') ? '&' : '?';
                const response = await fetch(`https://api.themoviedb.org/3/${apipath}${separator}page=${page}`, options);
                const result = await response.json();
                setdata(result.results ? result.results : result);
                setTotalPages(result.total_pages || 1);
            }
            catch (error) {
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        }
        fecthMovies();


    }, [apipath, page]);

    return { data, loading, totalPages };

}

export default useFetch;