const { NotImplementedError } = require('../lib');

/**
 * Given some integer, find the maximal number you can obtain
 * by deleting exactly one digit of the given number.
 *
 * @param {Number} n
 * @return {Number}
 *
 * @example
 * For n = 152, the output should be 52
 *
 */
function deleteDigit(n) {
    const s = String(n);
    const nLength = s.length;
    let maxNumber = 0;

    for (let i = 0; i < nLength; i++) {
        const newString = s.substring(0, i) + s.substring(i + 1);
        const newNumber = parseInt(newString, 10);

        if (newNumber > maxNumber) {
            maxNumber = newNumber;
        }
    }

    return maxNumber;
}

module.exports = {
  deleteDigit
};
