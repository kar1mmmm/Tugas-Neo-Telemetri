const btnBio = document.getElementById('btn-bio');
const bioDisplay = document.getElementById('bio-display');
const btnColor = document.getElementById('btn-color');
const colorCard = document.getElementById('color-card');
const btnAdd = document.getElementById('btn-add');
const inputItem = document.getElementById('input-item');
const itemList = document.getElementById('item-list');


function showBio() {
    const nama = "Abdul Karim algazali";
    const role = "Peserta Bootcamp ";
    const status = "Minggu 1";
    bioDisplay.innerHTML = `<strong>Nama:</strong> ${nama}<br><strong>Role:</strong> ${role}<br><strong>Status:</strong> ${status}`;
}


function changeCardColor() {
    const palette = ['#e74c3c', '#2ecc71', '#9b59b6', '#f39c12', '#1abc9c', '#3498db'];
    const randomIndex = Math.floor(Math.random() * palette.length);
    colorCard.style.backgroundColor = palette[randomIndex];
}


function addItem() {
    const text = inputItem.value.trim();
    if (text === "") {
        alert("Harap isi teks terlebih dahulu!");
        return;
    }
    const newItem = document.createElement('li');
    newItem.textContent = text;
    itemList.appendChild(newItem);
    inputItem.value = "";
    inputItem.focus();
}


function handleEnterKey(event) {
    if (event.key === 'Enter') {
        addItem();
    }
}


btnBio.addEventListener('click', showBio);
btnColor.addEventListener('click', changeCardColor);
btnAdd.addEventListener('click', addItem);
inputItem.addEventListener('keypress', handleEnterKey);