import { useRef, useState } from "react"
import type {Gif} from "../interfaces/gif.interface"
import { getGifsByQuery } from "../actions/get-gifs-by-query.action"

// const gifCache: Record <string,  Gif[]> = {}

export const useGifs = () => {
    
    const [gifs, setGifs] = useState<Gif[]>([])
    const [previousTerms, setPreviousTerms] = useState<string[]>([])

    const gifsCache = useRef<Record<string, Gif[]>>({});
    //HACER CACHE CON USE REF Y .CURRENT
    const handleTermClicked = async(term:string) => {
        if (gifsCache.current[term]){
            setGifs(gifsCache.current[term])
            return
        } 
    }
    
    const handleSearch = async(query: string) => {
    
    console.log(query)
        
    const term =  query.trim().toLocaleLowerCase()
    if (previousTerms.includes(term) || term == '') {
        return 
    } setPreviousTerms([term, ...previousTerms].splice(0,8))
    
    
    const gifs = await getGifsByQuery(term)
    setGifs(gifs)
    gifsCache.current[term] = gifs;
    }

  return ( {
    //Values
    gifs,
    previousTerms,

    //Methods - actions
    handleTermClicked,
    handleSearch,
    
  }
  )
}
