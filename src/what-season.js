const { NotImplementedError } = require('../lib');

/**
 * Extract season from given date and expose the enemy scout!
 *
 * @param {Date | FakeDate} date real or fake date
 * @returns {String} time of the year
 *
 * @example
 *
 * getSeason(new Date(2020, 02, 31)) => 'spring'
 *
 */
function getSeason(date) {
    if (date === undefined) {
        return 'Unable to determine the time of year!';
    }

    if (!(date instanceof Date) || date === null) {
        throw new Error('Invalid date!');
    }

    try {
        if (Object.getOwnPropertyNames(date).length > Object.getOwnPropertyNames(new Date()).length) {
            throw new Error('Invalid date!');
        }

        if (Object.keys(date).length > 0) {
            throw new Error('Invalid date!');
        }

        if (isNaN(date)) {
            throw new Error('Invalid date!');
        }

    } catch (e) {
        throw new Error('Invalid date!');
    }

    const month = date.getMonth();

    if (month === 11 || month <= 1) {
        return 'winter';
    } else if (month >= 2 && month <= 4) {
        return 'spring';
    } else if (month >= 5 && month <= 7) {
        return 'summer';
    } else {
        return 'autumn';
    }
}

module.exports = {
  getSeason
};
