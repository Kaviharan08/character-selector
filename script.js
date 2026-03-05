// 1. The list of names from your assignment
const characters = ["Garfiled","odie", "Ben 10", "bigchil", "Alien x", "diamondhead"];

// 2. Reference the HTML elements
const dropdown = document.getElementById('characterDropdown');
const displayImg = document.getElementById('mainImage');

// 3. Fill the dropdown menu with the names
characters.forEach(name => {
    let option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    dropdown.appendChild(option);
});

dropdown.addEventListener('change', function() {
    const selected = this.value;
    
    if (selected) {
        // This looks in your 'images' folder for 'Name.jpg'
        displayImg.src = `images/${selected}.jpg`;
        displayImg.style.display = 'block';
    } else {
        displayImg.style.display = 'none';
    }
});