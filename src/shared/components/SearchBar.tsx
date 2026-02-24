import { useEffect, useState } from "react";

interface Props {
    placeholder? : string;
    onQuery: (query:string) => void;
}

export const SearchBar = ({placeholder= 'Search', onQuery}:Props) => {


  const [query, setQuery] = useState('')
  
  ///Debounce 

  useEffect(()=>{

     const timeoutId = setTimeout(()=>{
      onQuery(query)
    },700)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [query,onQuery]);

  ///

  const HandleSearch = () => {onQuery(query); setQuery('')}

  const handleKeyDown = (event:React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key == 'Enter') {HandleSearch()}
  }
  return (

    <div className="search-container">
        <input 
        type="text" 
        placeholder={placeholder} 
        value = {query} 
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}/>
        <button onClick={HandleSearch}>Search</button>
    </div>
  )
}
