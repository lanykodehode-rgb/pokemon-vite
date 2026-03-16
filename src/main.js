import axios from "axios"

const button = document.querySelector("#searchBtn")
const result = document.querySelector("#result")

button.addEventListener("click", async () => {

const name = document.querySelector("#pokemonName").value.toLowerCase()

try {

const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)

const pokemon = response.data

const image = pokemon.sprites.front_default
const type = pokemon.types[0].type.name

result.innerHTML = `
<h2>${pokemon.name}</h2>
<img src="${image}">
<p>Type: ${type}</p>
`

} catch (error) {

result.innerHTML = "Pokemon not found"

}

})