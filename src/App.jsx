import { useState } from 'react'
import './App.css'
import SearchBar from './SearchBar'
import PokemonList from './PokemonList';

function App() {
  const [query, setQuery] = useState("");

  return (
    <>
    <div>
      <h1>Pokemon Explorer's</h1>
    </div>
    <SearchBar onSearch={setQuery} />
    <PokemonList search={query}/>
    
    </>
  )
}

export default App
