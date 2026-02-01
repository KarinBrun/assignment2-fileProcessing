const { longestWord, totalWords, countLines } = require('../src/textAnalyzer');

const fs = require('fs');
const testString = fs.readFileSync('./tests/test-strings.txt', 'utf8');

test('should return the longest word in a file', () => {
    let result = longestWord(testString);
    expect(result).toBe('Onemoreline');
})

test('should count words in a file', () => {
    const result = totalWords(testString);
    expect(result).toBe(10);
});

test('should count line in a file', () => {
    const result = countLines(testString);
    expect(result).toBe(4);
});
