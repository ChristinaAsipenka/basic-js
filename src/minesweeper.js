const { NotImplementedError } = require('../lib');

/**
 * In the popular Minesweeper game you have a board with some mines and those cells
 * that don't contain a mine have a number in it that indicates the total number of mines
 * in the neighboring cells. Starting off with some arrangement of mines
 * we want to create a Minesweeper game setup.
 *
 * @param {Array<Array>} matrix
 * @return {Array<Array>}
 *
 * @example
 * matrix = [
 *  [true, false, false],
 *  [false, true, false],
 *  [false, false, false]
 * ]
 *
 * The result should be following:
 * [
 *  [1, 2, 1],
 *  [2, 1, 1],
 *  [1, 1, 1]
 * ]
 */
function minesweeper(matrix) {
    if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
        return [];
    }

    const rows = matrix.length;
    const cols = matrix[0].length;
    const result = Array.from({ length: rows }, () => new Array(cols).fill(0));

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (matrix[i][j] === true) {
                for (let di = -1; di <= 1; di++) {
                    for (let dj = -1; dj <= 1; dj++) {

                        if (di === 0 && dj === 0) {
                            continue;
                        }

                        const neighborRow = i + di;
                        const neighborCol = j + dj;

                        const isValidNeighbor =
                            neighborRow >= 0 &&
                            neighborRow < rows &&
                            neighborCol >= 0 &&
                            neighborCol < cols;

                        if (isValidNeighbor) {
                            result[neighborRow][neighborCol] += 1;
                        }
                    }
                }
            }
        }
    }

    return result;
}

module.exports = {
  minesweeper
};
