/*
async function search(){
    try{
    const homeInputValue = document.querySelector('.home__input').value

const response = await fetch (`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`)

if(!response.ok){
    console.log('response fail')
}

const data = await response.json()
console.log(data)

const descriptions = document.querySelector('.descriptions')

descriptions.innerHTML = descriptionHTML(data)

    }
    catch{
        console.log('api fail')
    }

}
search()

function descriptionHTML(){
    return(
        `<div>
    <h1>${data.index}</h1>
</div>
        `
    )
    console.log(index)
}
*/
/*
async function search() {
  const homeInputValue = document.querySelector('.home__input2:checked').value.toLowerCase();
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Response failed');
            return; 
        }

        const data = await response.json();
        console.log(data);

        const descriptions = document.querySelector('.descriptions');

        descriptions.innerHTML = descriptionHTML(data);

    } catch (error) {
        console.log('API fail:', error); 
    }




function descriptionHTML(data) {
  
    return (
        `<div>
            <h1>${data.desc}</h1> 
        </div>`
    );
}
}
search();*/

/*
function race() {
    const input = document.querySelector('.home__input2');
    const raceInputChecked = input.checked.value
   console.log(raceInputChecked)
}

race()*/


/*

function race() {
    const input = document.querySelector('.home__input2'); // Select the checkbox
    if (input.checked) { // Check if the checkbox is checked
        const raceInputChecked = input.value; // Get the value of the checkbox
        console.log(raceInputChecked); // Log the value
    } else {
        console.log('Checkbox is not checked'); // Log if not checked
    }
 
    const HTML = document.querySelector('.html')
   HTML.innerHTML = raceHTML()


// Call the race function
race();

function raceHTML(){
     return(
       ` <div><p>{raceInputChecked}</p></div>`
    )
}
}*/


/* I TRY */


/*
const highElf = document.querySelector('.highElf')
const rockGnome = document.querySelector('.rockGnome')
const hillDwarf = document.querySelector('.hillDwarf')
const lightfootHalfling = document.querySelector('.lightfootHalfling')

const raceSubmitBtn = document.querySelector('.race__submit--btn')

const HTML = document.querySelector('.html')

 function race(){


        if(highElf.checked){ 
let homeInputValue = highElf.value
console.log(homeInputValue)
        }
                if(rockGnome.checked){
console.log(rockGnome.value)
        }
          if(hillDwarf.checked){
console.log(hillDwarf.value)
        }
          if(lightfootHalfling.checked){
console.log(lightfootHalfling.value)
        }

    


async function search() {
   //const homeInputValue = document.querySelector('.home__btn').value.toLowerCase()
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Response failed');
            return; 
        }

        const data = await response.json();
        console.log(data);

        const descriptions = document.querySelector('.descriptions');

        descriptions.innerHTML = descriptionHTML(data);
    } 
    catch (error) {
        console.log('API fail:', error); 
    }


function descriptionHTML(data) {
  
    return (
        `<div>
            <h1>${data.desc}</h1> 
        </div>`
    );
}
}
 
 }
*/

/* AI TRY */

/*
const highElf = document.querySelector('.highElf');
const rockGnome = document.querySelector('.rockGnome');
const hillDwarf = document.querySelector('.hillDwarf');
const lightfootHalfling = document.querySelector('.lightfootHalfling');

const raceSubmitBtn = document.querySelector('.race__submit--btn');

function race() {
    let homeInputValue; // Declare the variable outside

    if (highElf.checked) {
        homeInputValue = highElf.value; // Assign value if checked
    }
    if (rockGnome.checked) {
        homeInputValue = rockGnome.value;
    }
    if (hillDwarf.checked) {
        homeInputValue = hillDwarf.value;
    }
    if (lightfootHalfling.checked) {
        homeInputValue = lightfootHalfling.value;
    }

    if (homeInputValue) { // Check if a race was selected
        search(homeInputValue); // Pass the value to search
    } else {
        console.log('No race selected');
    }
}

async function search(homeInputValue) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Response failed');
            return; 
        }

        const data = await response.json();
        console.log(data);
        console.log(data.name)

        const descriptions = document.querySelector('.descriptions');
        descriptions.innerHTML = descriptionHTML(data);false

        const character = document.querySelector('.character');
        character.innerHTML = characterImg(data);false
    } 
    catch (error) {
        console.log('API fail:', error); 
    }


    

function characterImg() {

    if (data.name === "High Elf") {() => {
        return(`
            <div class="character">
                <img src="./assets/high-elf.jpg" alt="High Elf">
            </div>
        `);
    } else if (data.name === "Hill Dwarf") {
        return(`
            <div class="character">
                <img src="./assets/hill-dwarf.jpg" alt="Hill Dwarf">
            </div>
        `);
    } else if (data.name === "Rock Gnome") {
        return(`
            <div class="character">
                <img src="./assets/rock-gnome.jpg" alt="Rock Gnome">
            </div>
        `);
    } else if (data.name === "Lightfoot Halfling") {
        return(`
            <div class="character">
                <img src="./assets/lightfoot-halfling.jpg" alt="Lightfoot Halfling">
            </div>
        `);
    } else {
        return(`
            <div class="character__empty--spot"></div>
        `);
    }}
}

    
}

function descriptionHTML(data) {
    return (
        `<div>
            <h1>${data.desc}</h1> 
        </div>`
    );
}
*/

const highElf = document.querySelector('.highElf');
const rockGnome = document.querySelector('.rockGnome');
const hillDwarf = document.querySelector('.hillDwarf');
const lightfootHalfling = document.querySelector('.lightfootHalfling');

const raceSubmitBtn = document.querySelector('.race__submit--btn');

function race() {
const everything = document.querySelector(".home");
/*everything.classList.add("hidden");
    const loading = document.querySelector('.loading');
loading.innerHTML = "<h1>Loading...</h1>";

const character = document.querySelector('.character')
character.style.display= "none"*/


  let homeInputValue= null; 
 
    if (highElf.checked) {
        homeInputValue = highElf.value; }
    if (rockGnome.checked) {
        homeInputValue = rockGnome.value;
    }
    if (hillDwarf.checked) {
        homeInputValue = hillDwarf.value;
    }
    if (lightfootHalfling.checked) {
        homeInputValue = lightfootHalfling.value;
    }

     else {
        console.log(homeInputValue);
    }

 

async function search(homeInputValue) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Response failed');}
            
        
        const data = await response.json();
        console.log(data);
        console.log(data.name);

        const descriptions = document.querySelector('.descriptions');
        descriptions.innerHTML = descriptionHTML(data);

        const character = document.querySelector('.character');
        character.innerHTML = characterImg(data);
        character.style.display= "block";
    } 
    catch (error) {
        console.log('API fail:', error); 
    }
}}

function characterImg(data) {
    if (data.name === "high-elf") {
        return(`
            <div class="character">
                <img src="./assets/high-elf.jpg" alt="High Elf">
            </div>
        `);
    } else if (data.name === "hill-dwarf") {
        return(`
            <div class="character">
       <img src="./assets/hill__dwarf.jpg" alt="Hill Dwarf">
            </div>
        `);
    } else if (data.name === "Rock Gnome") {
        return(`
            <div class="character">
             <img src="./assets/rock__gnome.jpg" alt="Rock Gnome"> 
            </div>
        `);
    } else if (data.name === "Lightfoot Halfling") {
        return(`
            <div class="character">
              <img src="./assets/lightfoot__halfling.jpg" alt="Lightfoot Halfling">  
            </div>
        `);
    } else {
        return(`
            <div class="character__empty--spot"></div>
        `);
    }
    
}

function descriptionHTML(data) {
    return (
        `<div>
            <h1>${data.desc}</h1> 
        </div>`
    );
}


/* WEAPON */

/*
const highElf = document.querySelector('.highElf');
const rockGnome = document.querySelector('.rockGnome');
const hillDwarf = document.querySelector('.hillDwarf');
const lightfootHalfling = document.querySelector('.lightfootHalfling');

const raceSubmitBtn = document.querySelector('.race__submit--btn');

function class() {
    let classInputValue; // Declare the variable outside

    if (highElf.checked) {
        classInputValue = highElf.value; // Assign value if checked
    }
    if (rockGnome.checked) {
        classInputValue = rockGnome.value;
    }
    if (hillDwarf.checked) {
        classInputValue = hillDwarf.value;
    }
    if (lightfootHalfling.checked) {
        classInputValue = lightfootHalfling.value;
    }

    if (classInputValue) { // Check if a race was selected
        search(classInputValue); // Pass the value to search
    } else {
        console.log('No class selected');
    }
}
*/

/*
async function classSearch(classInputValue) {



    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/classes`);

        if (!response.ok) {
            console.log('Response failed');
            return; 
        }

        const data = await response.json();
        console.log(data);
        console.log(data.name);

        const descriptions = document.querySelector('.descriptions');
        descriptions.innerHTML = descriptionHTML(data);

        const character = document.querySelector('.character');
        character.innerHTML = characterImg(data);
    } 
    catch (error) {
        console.log('API fail:', error); 
    }
}
classSearch()
*/