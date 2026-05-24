let btn= document.querySelector(".searchButton")
let boxes=document.querySelector(".services-box")
let input=document.querySelector(".searchTerm")
let result = document.querySelector("#pokemon-result");


btn.addEventListener("click",()=>{
boxes.classList.add('hidden')
let pokemonName= input.value.toLowerCase().trim()


if(pokemonName===""){
    alert("Please enter a pokemon name")
    return;
}

fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonName)
.then(response => response.json())
.then(data => showPokemon(data))
.catch((error) => {
      result.innerHTML = "<p>❌ Pokémon not found</p>";
      result.classList.remove("hidden");
    })
})

function showPokemon(data) {
  let image = data.sprites.front_default;
  let name = data.name;
  let type = data.types[0].type.name;


  result.innerHTML = `
<div class="pokemon-card">
    <img src="${data.sprites.other['official-artwork'].front_default}">
    <h2>${data.name.toUpperCase()} (#${data.id})</h2>
    <p>Type: ${data.types.map(t => t.type.name).join(', ')}</p>
    <p>Height: ${data.height / 10} m</p>
    <p>Weight: ${data.weight / 10} kg</p>
    <p>Abilities: ${data.abilities.map(a => a.ability.name).join(', ')}</p>
    <p>HP: ${data.stats[0].base_stat} | Attack: ${data.stats[1].base_stat} | Defense: ${data.stats[2].base_stat}</p>
  </div>
`;
 result.classList.remove("hidden")}
