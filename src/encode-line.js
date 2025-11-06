const { NotImplementedError } = require('../lib');

/**
 * Given a string, return its encoding version.
 *
 * @param {String} str
 * @return {String}
 *
 * @example
 * For aabbbc should return 2a3bc
 *
 */

function encodeLine(str) {
    if (!str) {
        return '';
    }

    let result = '';
    let i = 0;
    const n = str.length;

    while (i < n) {
        const char = str[i];
        let count = 1;
        let j = i + 1;

        while (j < n && str[j] === char) {
            count++;
            j++;
        }

        if (count > 1) {
            result += count;
        }

        result += char;

        i = j;
    }

    return result;
}

module.exports = {
  encodeLine
};
