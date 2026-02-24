
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"
import { useGifs } from "./gifs/hooks/useGifs"




export const GifsApp = () => {
  const { gifs,previousTerms,handleTermClicked,handleSearch,} = useGifs()

  return (
    <>
        {/* {header} */}
        <CustomHeader title="Gifs finder"
        description="Find and share the perfect gif!"/>

        {/* {Seach} */}
        <SearchBar 
        placeholder="Busca lo que quieras"
        onQuery = {handleSearch}
        />

        {/* Previous searches */}
        <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>

        {/* Gifs */}
        <GifList gifs={gifs}/>
    
    </>                                                                                                                                                          
  )
}

