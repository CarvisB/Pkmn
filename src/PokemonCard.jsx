import React from 'react'
import { useEffect, useState } from 'react';

const typeColors = {
  fire: "#EE8130",
  water: "#6390F0",
  grass: "#7AC74C",
  electric: "#F7D02C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
  normal: "#A8A77A"
};

function PokemonCard({name, url}) {
  const [details, setDetails] = useState(null);

  useEffect(() =>{
    async function fetchDetails() {
      const res = await fetch(url);
      const data = await res.json();
      setDetails(data)
    }
    fetchDetails();
  }, [url]);

  //If data has not yet loaded
  if(!details) return (
  <div className='card'><p>Loading...</p></div>
  );
  //Building an image link
  const id = url.split('/').filter(Boolean).pop();
  const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  //Get typings
  const types = details.types.map((t) => t.type.name).join('/');

  return (
    <div className='card'>
      <h3>{name}</h3>
      <img src={img} alt={name} loading='lazy' />
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
  {details.types.map((t) => {
    const type = t.type.name;
    return (
      <span
        key={type}
        style={{
          backgroundColor: typeColors[type] || "#777",
          color: "white",
          padding: "4px 10px",
          borderRadius: "12px",
          textTransform: "capitalize",
          fontSize: "0.9rem",
        }}
      >
        {type}
      </span>
    );
  })}
</div>
    </div>
  )
}

export default PokemonCard