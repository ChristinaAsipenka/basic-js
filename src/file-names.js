const { NotImplementedError } = require('../lib');

/**
 * There's a list of file, since two files cannot have equal names,
 * the one which comes later will have a suffix (k),
 * where k is the smallest integer such that the found name is not used yet.
 *
 * Return an array of names that will be given to the files.
 *
 * @param {Array} names
 * @return {Array}
 *
 * @example
 * For input ["file", "file", "image", "file(1)", "file"],
 * the output should be ["file", "file(1)", "image", "file(1)(1)", "file(2)"]
 *
 */
function renameFiles(names) {
    const nameCounts = {};
    const result = [];

    for (const originalName of names) {
        let currentName = originalName;

        if (nameCounts.hasOwnProperty(currentName)) {
            let k = nameCounts[currentName];
            let uniqueNameFound = false;

            while (!uniqueNameFound) {
                const suffixedName = `${originalName}(${k})`;

                if (!nameCounts.hasOwnProperty(suffixedName)) {
                    currentName = suffixedName;
                    uniqueNameFound = true;
                }

                k++;
            }

            nameCounts[originalName] = k;

        }

        result.push(currentName);

        if (!nameCounts.hasOwnProperty(currentName)) {
            nameCounts[currentName] = 1;
        }
    }

    return result;
}

module.exports = {
  renameFiles
};
