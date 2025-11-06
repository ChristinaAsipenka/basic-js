const { decorateObject } = require('../lib');
const { NotImplementedError } = require('../lib');

/**
 * Implement chainMaker object according to task description
 *
 */
const chainMaker = {
    _chain: [],

    getLength() {
        return this._chain.length;
    },

    addLink(value) {
        const link = `( ${String(value)} )`;

        this._chain.push(link);

        return this;
    },

    removeLink(position) {
        const index = position - 1;
        const len = this._chain.length;

        const isInvalidIndex =
            !Number.isInteger(position) ||
            position <= 0 ||
            position > len;

        if (isInvalidIndex) {
            this._chain = [];
            throw new Error("You can't remove incorrect link!");
        }

        this._chain.splice(index, 1);

        return this;
    },

    reverseChain() {
        this._chain.reverse();

        return this;
    },

    finishChain() {
        const result = this._chain.join('~~');

        this._chain = [];

        return result;
    },
};

module.exports = {
  chainMaker,
};
