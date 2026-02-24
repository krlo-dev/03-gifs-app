import {describe,test,expect} from 'vitest';
import {render,screen} from '@testing-library/react'
import { CustomHeader } from './CustomHeader';

describe('CustomHeader', () => {

    const title = 'titleExample' 

    test('Should render the title correctly', () =>{
           
        //! Act
        render(<CustomHeader title= {title} />)
        //! Assert

        expect(screen.getByText(title)).toBeDefined()

    })

    test('Should render the description when provided', () =>{
        //! Arrange 
        const description = 'Description Example'
        //! Act
        render(<CustomHeader title = {title} description= {description} />)
        // screen.debug()
        //! Assert
        expect(screen.getByText(description)).toBeDefined()
        expect(screen.getByRole('paragraph')).toBeDefined()
        expect(screen.getByRole('paragraph').innerHTML).toBe(description)
    })
 
    test('Should not render description when not provied',() => {
       
        //! Act
        const {container} =  render(<CustomHeader title={title}/>)
        const divElement = container.querySelector('.content-center')
        const p = divElement?.querySelector('p')
        //!  Assert
        // const h1element = divElement?.querySelector('h1')
        // console.log(h1element?.innerHTML)
        expect(p).toBeNull
    })
})