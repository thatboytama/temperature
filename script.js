function tempConverter(temp, conv) {

    if (conv === 'cf') {
        return (temp * 1.8) + 32;
    }
    else if (conv === 'fk') {
        return (temp - 32) * 5 / 9 + 273.15;
    }
    else if (conv === 'kc') {
        return temp - 273.15;
    }
    else if (conv === 'ck') {
        return temp + 273.15;
    }
    else {
        return 'Invalid parameter';
    }
}



let tempValue = document.getElementById('temp-value');
let answer = document.getElementById('answer');



let cf = document.getElementById('cf');
let fk = document.getElementById('fk');
let kc = document.getElementById('kc');
let ck = document.getElementById('ck');



function handleConversion(conv, from, to) {

    let temp = prompt('Enter temperature in ' + from);

    if (temp === null || temp.trim() === '') {
        return;
    } 

    temp = Number(temp);

    if (isNaN(temp)) {
        answer.innerText = 'Please enter a valid number';
        return;
    }

    if (from === 'Kelvin' && temp < 0) {
        answer.innerText = 'Kelvin cannot be below zero';
        return;
    }

    let result = tempConverter(temp, conv);

    tempValue.innerText = temp + ' ' + from;

    answer.innerText = result.toFixed(2) + ' ' + to;
}


cf.addEventListener('click', function () {
    handleConversion('cf', 'Celsius', 'Fahrenheit');
});

fk.addEventListener('click', function () {
    handleConversion('fk', 'Fahrenheit', 'Kelvin');
});

kc.addEventListener('click', function () {
    handleConversion('kc', 'Kelvin', 'Celsius');
});

ck.addEventListener('click', function () {
    handleConversion('ck', 'Celsius', 'Kelvin');
});