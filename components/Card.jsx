import axios from 'axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

export default function Card({ pokemon, habilities }) {
  function decimeterToCentimeter(decimeter) {
    let centimeter = decimeter / 10
    centimeter = centimeter.toFixed(2)
    return centimeter
  }

  return (
    <>
      <h2 className="NomePokemon text-xl">
        {pokemon.id} - {pokemon.name.toUpperCase()}
      </h2>
      <div
        className="flex items-center justify-center w-full rounded-2xl px-4 py-8 my-4"
        style={{
          backgroundImage: "url('/bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <img
          src={
            pokemon.sprites.other.showdown.front_default
              ? pokemon.sprites.other.showdown.front_default
              : pokemon.sprites.other['official-artwork'].front_default
          }
          alt={pokemon.name}
          width={60}
          height={50}
        />
      </div>

      <div className="AlturaPokemon">
        <span className="rounded-lg">
          <span className="font-bold">Altura: </span>
          {decimeterToCentimeter(pokemon.height)}m{' '}
        </span>
      </div>
      <div className="PesoPokemon">
        <span className="rounded-lg">
          <span className="font-bold">Peso: </span>
          {pokemon.weight}Kg
        </span>
      </div>

      <p className="TipoPokemon">
        <span className="font-bold">Tipo: </span>
        {pokemon.types.map(t => (
          <span key={t.type.name} className=" ">
            {t.type.name}
          </span>
        ))}
      </p>
      <div className="HabilidadesPokemon flex flex-wrap">
        <span className="font-bold">Habilidades: </span>
        {pokemon.abilities.map(h => (
          <span key={h.ability.name} className=" ">
            {h.ability.name}
          </span>
        ))}
      </div>
    </>
  )
}
