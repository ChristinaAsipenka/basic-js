const { NotImplementedError } = require('../lib');

/**
 * Create a repeating string based on the given parameters
 *
 * @param {String} str string to repeat
 * @param {Object} options options object
 * @return {String} repeating string
 *
 *
 * @example
 *
 * repeater('STRING', { repeatTimes: 3, separator: '**',
 * addition: 'PLUS', additionRepeatTimes: 3, additionSeparator: '00' })
 * => 'STRINGPLUS00PLUS00PLUS**STRINGPLUS00PLUS00PLUS**STRINGPLUS00PLUS00PLUS'
 *
 */

function repeater(str, options) {
    const mainString = String(str);
    const repeatTimes = options.repeatTimes || 1;
    const separator = options.separator === undefined ? '+' : String(options.separator);

    let addition;
    if (options.addition !== undefined) {
        addition = String(options.addition);
    }

    const additionRepeatTimes = options.additionRepeatTimes || 1;
    const additionSeparator = options.additionSeparator === undefined ? '|' : String(options.additionSeparator);

    let additionPart = '';
    if (addition !== undefined) {
        const additionStrings = [];
        for (let i = 0; i < additionRepeatTimes; i++) {
            additionStrings.push(addition);
        }
        additionPart = additionStrings.join(additionSeparator);
    }

    const repeatedMainSegment = mainString + additionPart;
    const resultStrings = [];

    for (let i = 0; i < repeatTimes; i++) {
        resultStrings.push(repeatedMainSegment);
    }

    return resultStrings.join(separator);
}

module.exports = {
  repeater
};
