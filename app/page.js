'use client'
import Card from '@/components/Card'
import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Home() {
  const [pokemonList, setPokemonList] = useState([])
  const [pokemon, setPokemon] = useState([])
  const [habilities, setHabilities] = useState([])
  const [color, setColor] = useState([])

  const instance = axios.create({
    baseURL: 'https://pokeapi.co/api/v2/',
    timeout: 10000
  })

  useEffect(() => {
    const getPokemonList = async () => {
      try {
        const response = await instance.get('pokemon?limit=1200')
        setPokemonList(response.data.results)
      } catch (error) {
        console.log('Erro: ' + error)
      }
    }

    getPokemonList()
  }, [])

  useEffect(() => {
    const getPokemon = async () => {
      try {
        await Promise.all(
          pokemonList.map(async p => {
            const response = await instance.get(`pokemon/${p.name}`)
            setPokemon(prev => [...prev, response.data])
          })
        )
      } catch (error) {
        console.log('Erro: ' + error)
      }
    }

    getPokemon()
  }, [pokemonList])

  useEffect(() => {
    const getHabilities = async () => {
      try {
        await Promise.all(
          pokemonList.map(async p => {
            const response = await instance.get(`ability?limit=50`)
            setHabilities(prev => [...prev, response.data])
          })
        )
      } catch (error) {
        console.log('Erro: ' + error)
      }
    }

    getHabilities()
  }, [pokemonList])

  useEffect(() => {
    const getColor = async () => {
      try {
        const response = await instance.get(`pokemon-color/?limit=10`)
        console.log(response.data)
        setColor(response.data)
      } catch (error) {
        console.log('Erro: ' + error)
      }
    }

    getColor()
  }, [])

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-3xl font-bold">Pokédex</h1>
      <div className="flex justify-center flex-wrap gap-4">
        {pokemon &&
          pokemon.map(p => (
            <div
              className="bg-gray-800 border-white border-2 w-60 p-4 rounded-lg shadow-lg flex flex-col items-start justify-start text-white"
              key={p.id}
            >
              <Card key={p.id} pokemon={p} />
            </div>
          ))}
      </div>
    </div>
  )
}
