const highElf = document.querySelector(".highElf");
const rockGnome = document.querySelector(".rockGnome");
const hillDwarf = document.querySelector(".hillDwarf");
const lightfootHalfling = document.querySelector(".lightfootHalfling");

const characterImg = document.querySelector(".character__img");
const raceSubmitBtn = document.querySelector(".race__submit--btn");



const raceDescriptions = document.querySelector(".race__descriptions")


raceSubmitBtn.addEventListener("click", race);

function race(e) {
  e.preventDefault();

  let character = null;

  if (highElf.checked) {
    character = "high-elf";
  }
  if (rockGnome.checked) {
    character = "rock-gnome";
  }
  if (hillDwarf.checked) {
    character = "hill-dwarf";
  }
  if (lightfootHalfling.checked) {
    character = "lightfoot-halfling";
  } else {
    console.log("another");
  }
  console.log(character);

  if (character === "high-elf") {
    characterImg.innerHTML = `<div>
        <img src="./assets/high-elf.jpg" />
    </div>`;
  }
  if (character === "rock-gnome") {
    characterImg.innerHTML = `<div>
        <img src="./assets/rock__gnome.jpg" />
    </div>`;
  }
  if (character === "hill-dwarf") {
    characterImg.innerHTML = `<div>
        <img src="./assets/hill__dwarf.jpg" />
    </div>`;
  }
  if (character === "lightfoot-halfling") {
    characterImg.innerHTML = `<div>
        <img src="./assets/lightfoot__halfling.jpg" />
    </div>`;
  }

  characterDescription(character)
 
}

async function characterDescription(character){
 
const responseRace = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${character}`);


if(!responseRace.ok){
   console.log("error in fetch") 
}

const descriptionRace = await responseRace.json();

console.log(descriptionRace.desc)

if(descriptionRace){
   
    raceDescriptions.innerHTML = `<div><h1>${descriptionRace.desc}</h1></div>`
}
else{console.log('error')
}

}
/*  CHOOSE YOUR CLASS!!!! */


async function classSearch(){

const responseClass = await fetch(`https://www.dnd5eapi.c/api/2014/classes`);
const dataClass = await responseClass.json()

console.log(dataClass.results)
}
classSearch()

/*
if(!responseRace.ok){
   console.log("error in fetch") 
}

}*/