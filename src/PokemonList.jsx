import React from 'react'
import { useEffect, useState } from "react";
import PokemonCard from './PokemonCard';

function PokemonList({ search }) {
  const[pokemon, setPokemon] = useState([]);
  const [offset, setOffset] = useState(0);
  
  useEffect(() => {
    async function fetchPokemon() {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);
      const data = await res.json();
      setPokemon((prev) => [...prev, ...data.results]);
    }

    fetchPokemon();
  }, [offset]);
  
  const fPokemon = pokemon.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{textAlign: "center"}}>
      <div className='grid'>
        {fPokemon.map((p) => (
        <PokemonCard key={p.name} name={p.name} url={p.url} />
        ))}
      </div>
      <button 
        onClick={() => setOffset(offset + 20)}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          fontSize: "1rem",
          borderRadius: '8px',
          border: "none",
          backgroundColor: "#3B4CCA",
          color: "white",
          cursor: "pointer"
        }}
      >
        Load More
      </button>
    </div>
  )
}

export default PokemonList