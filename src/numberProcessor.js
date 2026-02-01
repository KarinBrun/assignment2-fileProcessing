function convertNum(file){
    let lines = file.split('\n');
    let nums = [];

    for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.length > 0) {
                nums.push(parseFloat(line));
            }
    }

    return nums;
}

function calcSum(file){
    let numbers = convertNum(file);
    let sum = 0;
    for (let x=0;x<numbers.length;x++){
        sum = sum + numbers[x]
    }
    return sum;
}

function highLow(file){
    let numbers = convertNum(file);
    let sortedNumbers = numbers.sort((a, b) => a - b);
    let lowVal = sortedNumbers[0];
    let highVal = sortedNumbers[sortedNumbers.length - 1];
    return [lowVal, highVal];
}

function average(file){
    let numbers = convertNum(file);
    let averaged = calcSum(file) / numbers.length;
    return averaged;
}

const fs = require('fs');
const numbers = fs.readFileSync('./data/sample-numbers.txt', 'utf8');

//console.log("The total sum is: " + calcSum(numbers))
//console.log("The lowest and highest values are: " + highLow(numbers))
//console.log("The average is: " + average(numbers))

module.exports = { calcSum, highLow, average };