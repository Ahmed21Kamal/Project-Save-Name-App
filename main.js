let nameInput = document.getElementById('nameInput');
let saveBtn = document.getElementById('saveBtn');
let message = document.getElementById('message');

saveBtn.onclick = function() {
    let data = nameInput.value;

    if (data != '') {
        message.innerText = data;
        localStorage.setItem('Name', data)
        nameInput.value = '';

    } else {
        alert('Input Is Emty')
    }
}

let savedName = localStorage.getItem('Name');

if (savedName != null) {
    message.innerText = savedName;
}