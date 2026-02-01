function totalWords(file) {
    let parsedFile = file.split(/\s+/);
    let countWords = parsedFile.length;
    return countWords;
}

function longestWord(file) {
    let parsedFile = file.split(/\s+/);
    let sortedFile = parsedFile.sort((a, b) => b.length - a.length);
    return sortedFile[0];
}

function countLines(file) {
    let lines = file.split(/\r\n|\r|\n/);
    return lines.length;
}

const fs = require('fs');
const quotes = fs.readFileSync('./data/quotes.txt', 'utf8');
const sampText = fs.readFileSync('./data/sample-text.txt', 'utf8');

//console.log("The longest word is: " + longestWord(quotes))
//console.log("The total number of words is: " + totalWords(quotes))
//console.log("The number of lines is: " + countLines(quotes))

module.exports = { longestWord, totalWords, countLines };