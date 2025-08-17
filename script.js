


function processAddresses() {
    // user input
    const input = document.getElementById('addressInput').value;
    // convert address to lowercaseAddresses
    const lowercaseAddresses = input.toLowerCase();
    // display result
    document.getElementById('show').textContent = lowercaseAddresses;

}


function checkDiscount() {
    const itemCount = (document.getElementById('itemCount').value);
    const resultDiv = document.getElementById('result');
    if (itemCount % 2 === 0) {
        resultDiv.innerHTML = `You're qualify for a discount! You have <b>${itemCount} </b> items.`;
    } else {
        resultDiv.innerHTML = `No discount. Try adding one more item to qualify! (You have <b>${itemCount}</b> items)`;
    }
}



function categorizeTemperature() {
    const input = document.getElementById('temperature').value;
    const checkDiv = document.getElementById('check');

    if (input < 19) {
        category = '❄️ cold';
    } else if (input >= 20 && input <= 28) {
        category = '🌤️ warm';
    } else if (input <= 28) {
        category = '🔥 hot';
    } else if (input >= 30) {
        category = '🌡️ Unclassified range';
    }
    checkDiv.innerHTML = `Temperature:<b> ${input}°C</b> → Category:<b> ${category}</b> `;
}


function calculateBMI() {
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const viewDiv = document.getElementById('view');

    const bmi = weight / (height * height);
    let category = '';

    if (bmi < 18.5) {
        category = 'underweight';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'normal';
    } else if (bmi >= 25.0 && bmi <= 29.0) {
        category = 'overweight'
    } else if (bmi >= 30.0) {
        category = 'obese'
    }
    viewDiv.innerHTML = ` BMI: <strong>${bmi.toFixed(2)}</strong><br> Category: <strong>${category}</strong>`;

}

function calculateWeight() {
    const input = document.getElementById('luggage').value;
    const kanoDiv = document.getElementById('kano');
    if (input < 20) {
        category = 'Underweight';
    } else if (input >= 20 && input <= 29.9) {
        category = ' Allowed';
    } else if (input >= 30) {
        category = 'Overweight'
    }
    kanoDiv.innerHTML = `Luggage Weight:<b> ${input}kg </b>    -> Categories:<b> ${category}</b> `;
}