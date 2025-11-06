const { NotImplementedError } = require('../lib');

/**
 * Given matrix where you have to find cats by ears "^^"
 *
 * @param {Array<Array>} matrix
 * @return {Number} count of cats found
 *
 * @example
 * countCats([
 *  [0, 1, '^^'],
 *  [0, '^^', 2],
 *  ['^^', 1, 2]
 * ]) => 3`
 *
 */
function countCats( matrix) {
    if (!Array.isArray(matrix) || matrix.length === 0) {
        return 0;
    }

    const flatArray = matrix.flat();
    const catsFound = flatArray.filter(item => item === '^^');

    return catsFound.length;
}

module.exports = {
  countCats
};
