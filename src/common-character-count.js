const { NotImplementedError } = require('../lib');

/**
 * Given two strings, find the number of common characters between them.
 *
 * @param {String} s1
 * @param {String} s2
 * @return {Number}
 *
 * @example
 * For s1 = "aabcc" and s2 = "adcaa", the output should be 3
 * Strings have 3 common characters - 2 "a"s and 1 "c".
 */

function getCommonCharacterCount(s1, s2) {
    const s1Frequencies = {};
    for (const char of s1) {
        s1Frequencies[char] = (s1Frequencies[char] || 0) + 1;
    }

    let commonCount = 0;

    for (const char of s2) {
        if (s1Frequencies[char] > 0) {
            commonCount++;
            s1Frequencies[char]--;
        }
    }

    return commonCount;
}

module.exports = {
  getCommonCharacterCount
};
