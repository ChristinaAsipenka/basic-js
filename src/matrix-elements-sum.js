const { NotImplementedError } = require('../lib');

/**
 * Given matrix, a rectangular matrix of integers,
 * just add up all the values that don't appear below a "0".
 *
 * @param {Array<Array>} matrix
 * @return {Number}
 *
 * @example
 * matrix = [
 *  [0, 1, 1, 2],
 *  [0, 5, 0, 0],
 *  [2, 0, 3, 3]
 * ]
 *
 * The result should be 9
 */
function getMatrixElementsSum(matrix) {
    if (!matrix || matrix.length === 0) {
        return 0;
    }

    const numRows = matrix.length;
    const numCols = matrix[0].length;
    let totalSum = 0;

    const isHaunted = new Array(numCols).fill(false);

    for (let i = 0; i < numRows; i++) {
        for (let j = 0; j < numCols; j++) {
            const element = matrix[i][j];

            if (element === 0) {
                isHaunted[j] = true;
            }

            if (element !== 0 && !isHaunted[j]) {
                totalSum += element;
            }

        }
    }

    return totalSum;
}

module.exports = {
  getMatrixElementsSum
};
