// Elements
const carName = document.getElementById("car-name");
const carType = document.getElementById("car-type");
const carImg = document.getElementById("car-img");
const makeList = document.getElementById("make-list");
const guessBtn = document.getElementById("guess-btn");
const correctEl = document.getElementById("correct");
const totalEl = document.getElementById("total");

// Car makes
const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Populate dropdown
makes.forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeList.appendChild(option);
});

// Cars array (name, type, make, images)
const cars = [
    { name: "Cabriolet", type: "Convertible", make: "Ford", images: ["ford1.jpg","ford-mustang-1966.png"] },
    { name: "Corolla", type: "Sedan", make: "Toyota", images: ["corolla.jpg","toyota.png"] },
    { name: "Beetle", type: "Compact", make: "VW", images: ["vw1.jpg"] },
    { name: "A4", type: "Sedan", make: "Audi", images: ["audi1.jpg"] },
    { name: "320i", type: "Sedan", make: "BMW", images: ["bmw1.jpg"] },
    { name: "C-Class", type: "Sedan", make: "Benz", images: ["mercedes1.jpg"] }
];

// Game state
let currentCar = null;
let correct = 0;
let total = 0;

// Function to pick random car
function pickRandomCar() {
    const index = Math.floor(Math.random() * cars.length);
    currentCar = cars[index];

    carName.textContent = currentCar.name;
    carType.textContent = currentCar.type;

    // Random image (or first if only one)
    const imgIndex = Math.floor(Math.random() * currentCar.images.length);
    carImg.src = `images/${currentCar.images[imgIndex]}`;
    carImg.classList.remove("hidden");

    // Enable guess button
    guessBtn.disabled = false;
    guessBtn.classList.remove("disabled");
}

// Process a guess
guessBtn.addEventListener("click", () => {
    guessBtn.disabled = true;
    guessBtn.classList.add("disabled");

    const selectedMake = makeList.value;
    if(selectedMake === currentCar.make){
        correct++;
        correctEl.textContent = correct;
    }
    total++;
    totalEl.textContent = total;

    // Pick new random car
    pickRandomCar();
});

// Initialize first car on page load
window.addEventListener("load", () => {
    pickRandomCar();
});