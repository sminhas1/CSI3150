// Counter to track how many animals are visible
let animalCount = 0;

// Called when a Reveal button is clicked
function revealAnimal(animal) {
  // Show the image
  document.getElementById(animal + '-img').classList.remove('hidden');
  // Show the Hide Result button
  document.getElementById(animal + '-hide').classList.remove('hidden');
  // Turn the Reveal button green
  document.getElementById(animal + '-reveal').classList.add('active');
  // Increase counter
  animalCount++;
  document.getElementById('counter').textContent = animalCount;
}

// Called when a Hide Result button is clicked
function hideAnimal(animal) {
  // Hide the image
  document.getElementById(animal + '-img').classList.add('hidden');
  // Hide the Hide Result button
  document.getElementById(animal + '-hide').classList.add('hidden');
  // Reset the Reveal button back to original style
  document.getElementById(animal + '-reveal').classList.remove('active');
  // Decrease counter
  animalCount--;
  document.getElementById('counter').textContent = animalCount;
}

// Called when Reset Zoo is clicked
function resetZoo() {
  // Hide all three animals
  hideAnimal('cat');
  hideAnimal('dog');
  hideAnimal('cow');
  // Reset counter to 0
  animalCount = 0;
  document.getElementById('counter').textContent = 0;
}