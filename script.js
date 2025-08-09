function convertTemperature() {
    let temp = parseFloat(document.getElementById("temperature").value);
    let selectedUnit = document.querySelector('input[name="ok"]:checked');
    let resultElement = document.getElementById("result");

    if (!selectedUnit || isNaN(temp)) {
        resultElement.innerText = "Please enter a valid temperature and select a unit.";
        resultElement.style.display = "block";
        return;
    }

    let unit = selectedUnit.value;
    let output = "";

    if (unit === "Celsius") {
        let fahrenheit = (temp * 9 / 5) + 32;
        let kelvin = temp + 273.15;
        output = `Converted Temperature: Fahrenheit: ${fahrenheit.toFixed(2)} °F, Kelvin: ${kelvin.toFixed(2)} K`;
    } else if (unit === "Fahrenheit") {
        let celsius = (temp - 32) * 5 / 9;
        let kelvin = (temp - 32) * 5 / 9 + 273.15;
        output = `Converted Temperature: Celsius: ${celsius.toFixed(2)} °C, Kelvin: ${kelvin.toFixed(2)} K`;
    } else if (unit === "Kelvin") {
        let celsius = temp - 273.15;
        let fahrenheit = (temp - 273.15) * 9 / 5 + 32;
        output = `Converted Temperature: Celsius: ${celsius.toFixed(2)} °C, Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
    }

    resultElement.innerText = output;
    resultElement.style.display = "block";
}

function clearLan() {
    document.getElementById("temperature").value = "";
    document.querySelectorAll('input[name="ok"]').forEach(radio => radio.checked = false);
    let resultElement = document.getElementById("result");
    resultElement.style.display = "none";
    resultElement.innerText = "";
}