/*{
  "ability-scores": "/api/2014/ability-scores",
  "classes": "/api/2014/classes",
  "conditions": "/api/2014/conditions",
  "damage-types": "/api/2014/damage-types",
  "equipment-categories": "/api/2014/equipment-categories",
  "equipment": "/api/2014/equipment",
  "features": "/api/2014/features",
  "languages": "/api/2014/languages",
  "magic-schools": "/api/2014/magic-schools",
  "monsters": "/api/2014/monsters",
  "proficiencies": "/api/2014/proficiencies",
  "races": "/api/2014/races",
  "skills": "/api/2014/skills",
  "spells": "/api/2014/spells",
  "subclasses": "/api/2014/subclasses",
  "subraces": "/api/2014/subraces",
  "traits": "/api/2014/traits",
  "weapon-properties": "/api/2014/weapon-properties"
}*/







async function search(){
     const homeInputValue = document.querySelector('.home__input').value
   
   try{
    const response = await fetch (`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`)

    if(!response.ok){
        console.log('Trouble finding Response.')
    }
    const data = await response.json();
    console.log(data)


    const descriptions = document.querySelector('.descriptions')
    descriptions.innerHTML = 
    
    function test(){
    
    if(homeInputValue == true) {return `<p>hi!</p>`}}

    data.map((desc) => descriptionHTML(desc)).join("")

   }
   catch{
    console.error('trouble with api')
   }


}
search()


function descriptionHTML(desc){
    return(
        ` <div class="description__container">
            <label >Description</label>
            <p>${desc}</p>
        </div>`
    )
}
/*

async function search() {
    const homeInputValue = document.querySelector('.home__input').value;

    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2014/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Trouble finding Response.');
            return; // Exit the function if the response is not okay
        }

        const data = await response.json();
        console.log(data);

        const descriptions = document.querySelector('.descriptions'); // Fixed class name
        // Check if data has the expected structure
        if (data && data.desc) { // Assuming 'desc' is the correct property
            descriptions.innerHTML = descriptionHTML(data.desc); // Use the correct property
        } else {
            descriptions.innerHTML = '<p>No descriptions found.</p>'; // Handle case when no descriptions are found
        }

    } catch (error) {
        console.error('Trouble with API:', error); // Log the error
    }
}

search();

function descriptionHTML(desc) {
    return `
     <div class="description__container">
            <label>Description</label>
            <p>${desc}</p>
        </div>
    `;
}*/
/*
async function search() {
    const homeInputValue = document.querySelector('.home__input').value;

    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/subraces/${homeInputValue}`);

        if (!response.ok) {
            console.log('Trouble finding Response.');
            return; // Exit the function if the response is not okay
        }

        const data = await response.json();
        console.log(data);

        const descriptions = document.querySelector('.descriptions'); // Fixed class name
        // Check if data has the expected structure
        if (data && data.index) { // Assuming 'desc' is the correct property
            descriptions.innerHTML = descriptionHTML(data.index); // Use the correct property
        } else {
            descriptions.innerHTML = '<p>No descriptions found.</p>'; // Handle case when no descriptions are found
        }

    } catch (error) {
        console.error('Trouble with API:', error); // Log the error
    }
}

search();

function descriptionHTML(index) {
    return `
     <div class="description__container">
            <label>Description</label>
            <p>${index}</p>
        </div>
    `;
}*/