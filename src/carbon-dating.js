const MODERN_ACTIVITY = 15;
const HALF_LIFE_PERIOD = 5730;

/**
 * Determine the age of archeological find by using
 * given MODERN_ACTIVITY and HALF_LIFE_PERIOD values
 *
 * @param {String} sampleActivity string representation of current activity
 * @return {Number | Boolean} calculated age in years or false
 * in case of incorrect sampleActivity
 *
 * @example
 *
 * dateSample('1') => 22387
 * dateSample('WOOT!') => false
 *
 */
function dateSample(sampleActivity) {
    if (typeof sampleActivity !== 'string') {
        return false;
    }

    const activity = parseFloat(sampleActivity);

    if (isNaN(activity) || activity <= 0 || activity > MODERN_ACTIVITY) {
        return false;
    }

    const LN2_FOR_TESTS = 0.693;
    const DECAY_CONSTANT = LN2_FOR_TESTS / HALF_LIFE_PERIOD;
    const age = Math.log(MODERN_ACTIVITY / activity) / DECAY_CONSTANT;

    return Math.round(age);
}

module.exports = {
  dateSample
};