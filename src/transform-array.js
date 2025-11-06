const { NotImplementedError } = require('../lib');

/**
 * Create transformed array based on the control sequences that original
 * array contains
 *
 * @param {Array} arr initial array
 * @returns {Array} transformed array
 *
 * @example
 *
 * transform([1, 2, 3, '--double-next', 4, 5]) => [1, 2, 3, 4, 4, 5]
 * transform([1, 2, 3, '--discard-prev', 4, 5]) => [1, 2, 4, 5]
 *
 */
function transform(arr) {
    if (!Array.isArray(arr)) {
        throw new Error("'arr' parameter must be an instance of the Array!");
    }

    if (arr.length === 0) {
        return [];
    }

    const result = [];
    const tempArr = [...arr];

    for (let i = 0; i < tempArr.length; i++) {
        const element = tempArr[i];
        const prevIndex = i - 1;
        const nextIndex = i + 1;

        switch (element) {
            case '--discard-next':
                if (nextIndex < tempArr.length) {
                    tempArr[nextIndex] = undefined;
                }
                break;

            case '--discard-prev':
                if (prevIndex >= 0 && tempArr[prevIndex] !== undefined) {
                    result.pop();
                }
                break;

            case '--double-next':
                if (nextIndex < tempArr.length && tempArr[nextIndex] !== undefined) {
                    result.push(tempArr[nextIndex]);
                }
                break;

            case '--double-prev':
                if (prevIndex >= 0 && tempArr[prevIndex] !== undefined) {
                    result.push(tempArr[prevIndex]);
                }
                break;

            default:
                if (element !== undefined) {
                    result.push(element);
                }
                break;
        }
    }

    return result;
}

module.exports = {
  transform
};
