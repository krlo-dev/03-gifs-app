
import type { GiphyResponse } from '../interfaces/gihpy.response'
import type { Gif } from '../interfaces/gif.interface'
import { giphyApi } from '../api/giphy.api'



export const getGifsByQuery = async(query:string): Promise<Gif[]> => {
    
    if (query.trim().length === 0) {
        return []
    }

    try {
        const response = await giphyApi<GiphyResponse>('/search' , {params: {
        q:query,
        limit:10,
        // lang:'es',
        // api_key :import.meta.env.VITE_GIPHY_KEY
    }})
    
    // await fetch(`https://api.giphy.com/v1/gifs/search?api_key=JLkQg7t7qFTkGjf1m4N3VUTweLnporiU&q=${query}&limit=10&lang=es`)

    // console.log(response.data)

    return response.data.data.map((gif) => ({
        id:gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height)
    }))
    } catch (error) {
        console.error(error)
        return []
    }
    
}

