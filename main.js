// Global declarations
let randomVictim;

let victimPortraitDiv = document.getElementById("portrait-div");
let victimNameDiv = document.getElementById("name-div");
let victimDescriptionDiv = document.getElementById("personal-info-div");

// Button grabs a random victim from list
let randomButton = document.getElementById("random-button");

randomButton.addEventListener("click", function (event) {
  randomVictim = victims[Math.floor(Math.random() * victims.length)];

  // If portrait is there, remove it before adding a new one
  removeLastElementChild(victimPortraitDiv);
  getVictimPortrait(victimPortraitDiv);

  // If name is there, remove it before adding a new one
  removeLastElementChild(victimNameDiv);
  getVictimName(victimNameDiv);

  removeLastElementChild(victimDescriptionDiv);
  getVictimInfo(victimDescriptionDiv);
  // TODO - Find out what info im putting under the portraits and put it there
});

// Removes last child element from element if one exists
function removeLastElementChild(element){
    if (element.childElementCount > 0){
        element.removeChild(element.lastElementChild);
      }
}

// Gets victim name and puts it in a div
function getVictimName(container) {
    // Creates new p tag for name
    let victimNameElement = document.createElement("h2");

    // puts first and last name into p tag
    victimNameElement.innerText = randomVictim["results"]["0"]["name"]["first"] + " " + randomVictim["results"]["0"]["name"]["last"];

    // Assigns the "victim-name" id to the name p tag
    victimNameElement.id = "victim-name";

    container.appendChild(victimNameElement);
}

// Gets victim portrait and puts it in a div
function getVictimPortrait(container) {
  // Finds portrait from victim data and displays it to HTML. Also applies victim-portrait tag for stylization.
  let victimPortrait = document.createElement("img");
  victimPortrait.src = randomVictim["results"]["0"]["picture"]["large"];
  victimPortrait.id = "victim-portrait";
  container.appendChild(victimPortrait);

}

function getVictimInfo(container) {
  console.log("getVictimInfo RUNNING");
  let victimDescription = document.createElement("p");
  victimDescription.innerHTML = `
  <strong>Age</strong>: ${randomVictim["results"]["0"]["dob"]["age"]}
  <br>
  <strong>Sex</strong>: ${randomVictim["results"]["0"]["gender"]}
  <br>
  <strong>Country</strong>: ${randomVictim["results"]["0"]["location"]["country"]}
  <br>
  <strong>Address</strong>: ${randomVictim["results"]["0"]["location"]["street"]["number"]} ${randomVictim["results"]["0"]["location"]["street"]["name"]}
  <br>
  <strong>Zip Code</strong>: ${randomVictim["results"]["0"]["location"]["postcode"]}
  <br>
  <strong>DOB (YYYY-MM-DD)</strong>: ${randomVictim["results"]["0"]["dob"]["date"].substring(0,10)}
  <br>
  <strong>SSN</strong>: ${Math.floor(Math.random() * 900 + 100).toString()}-${randomVictim["results"]["0"]["dob"]["date"].substring(5,7)}-${randomVictim["results"]["0"]["dob"]["date"].substring(0,4)}
  <br>
  <br>
  <strong>Cellphone Number</strong>: ${randomVictim["results"]["0"]["cell"]}
  <br>
  <strong>E-mail</strong>: ${randomVictim["results"]["0"]["email"]}
  <br>
  <strong>E-mail Password</strong>: ${randomVictim["results"]["0"]["login"]["password"]}

  `
  container.appendChild(victimDescription);
}
