const { calcSum, highLow, average } = require('../src/numberProcessor');

const fs = require('fs');
const testNums = fs.readFileSync('./tests/test-numbers.txt', 'utf8');

test('should calculate the total sum of a file', () => {
    let result = calcSum(testNums);
    expect(result).toBe(440);
})

test('should find the lowest and highest number in a file', () => {
    const result = highLow(testNums);
    expect(result).toEqual([78,96]);
});

test('should calculate the average of a file', () => {
    const result = average(testNums);
    expect(result).toBe(88);
});
