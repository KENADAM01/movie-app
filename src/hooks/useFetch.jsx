import { useState, useEffect } from "react";
import { options } from "../uilits/options";

const useFetch = (apipath) => {
    
    const [data, setdata] =useState([]);

    useEffect(() => {

        async function fecthMovies(){
             try{
                 const response = await fetch(`https://api.themoviedb.org/3/${apipath}`, options);
                 const result = await response.json();
                 setdata(result.results ? result.results : result);
             }
            catch(error){
                console.log(error);
            }
        }
        fecthMovies();
        
        
    }, [apipath]);

    return {data};
        
}

export default useFetch;