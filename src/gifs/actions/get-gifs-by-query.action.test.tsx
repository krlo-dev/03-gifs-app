import { beforeEach, describe, expect, test, vi } from "vitest";
import { getGifsByQuery } from "./get-gifs-by-query.action";

import AxiosMockAdaptar from 'axios-mock-adapter'
import { giphyApi } from "../api/giphy.api";
import {giphySearchResponseMock} from "../../../tests/mocks/giphy.response.data"


describe('getGifsByQuery', () => { 
    let mock = new AxiosMockAdaptar(giphyApi)


    beforeEach(() => {
        // mock.reset()
        mock = new AxiosMockAdaptar(giphyApi)
    })


    // test('should return a list of gifs', async() => {
    //     const gifs = await getGifsByQuery('goku');
    //     const [gif1] = gifs
    //     console.log(gif1)

    //     expect(gifs.length).toBe(10)

    //     expect(gif1).toStrictEqual(
    //         {
    //             id: expect.any(String),
    //             title: expect.any(String),
    //             url: expect.any(String),
    //             width: expect.any(Number),
    //             height: expect.any(Number)
    //         }
    //     )
    // })
    
    test('should return a list of gifs', async () => {
        
        mock.onGet('/search').reply(200, giphySearchResponseMock )

        const gifs = await getGifsByQuery('Goku')
        expect(gifs.length).toBe(10)
        gifs.forEach(gif => {
            expect( typeof gif.id).toBe('string')
            expect( typeof gif.title).toBe('string')
            expect( typeof gif.url).toBe('string')
            expect( typeof gif.width).toBe('number')
            expect( typeof gif.height).toBe('number')
            
        })
        // console.log (gifs)
    })

    test('should return an empty list of gifs if query is empty', async () => {
        mock.restore()
        mock.onGet('/search').reply(200, giphySearchResponseMock )

        const gifs = await getGifsByQuery('')
        expect(gifs.length).toBe(0)
        // console.log (gifs)
    })

    test('should handlle error, when the API returns error', async () => {
        
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation( () => {})
       
        mock.onGet('/search').reply(400, {
            data: { 
                message: 'Bad request'
            }
        })

        const gifs = await getGifsByQuery('goku')

        expect(gifs.length).toBe(0)
        expect(consoleErrorSpy).toHaveBeenCalled();
        expect(consoleErrorSpy).toHaveBeenCalledWith(expect.anything())
    })
 })