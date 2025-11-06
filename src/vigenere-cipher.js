const { NotImplementedError } = require('../lib');

/**
 * Implement class VigenereCipheringMachine that allows us to create
 * direct and reverse ciphering machines according to task description
 *
 * @example
 *
 * const directMachine = new VigenereCipheringMachine();
 *
 * const reverseMachine = new VigenereCipheringMachine(false);
 *
 * directMachine.encrypt('attack at dawn!', 'alphonse') => 'AEIHQX SX DLLU!'
 *
 * directMachine.decrypt('AEIHQX SX DLLU!', 'alphonse') => 'ATTACK AT DAWN!'
 *
 * reverseMachine.encrypt('attack at dawn!', 'alphonse') => '!ULLD XS XQHIEA'
 *
 * reverseMachine.decrypt('AEIHQX SX DLLU!', 'alphonse') => '!NWAD TA KCATTA'
 *
 */
class VigenereCipheringMachine {
    static ALPHABET_SIZE = 26;
    static ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    constructor(isDirect = true) {
        this.isDirect = isDirect;
    }

    _validateArgs(message, key) {
        if (message === undefined || key === undefined) {
            throw new Error('Incorrect arguments!');
        }
    }

    _cipher(message, key, isEncrypt) {
        this._validateArgs(message, key);

        const msgUpper = message.toUpperCase();
        const keyUpper = key.toUpperCase();

        let result = '';
        let keyIndex = 0;

        for (let i = 0; i < msgUpper.length; i++) {
            const msgChar = msgUpper[i];
            const msgCharCode = msgChar.charCodeAt(0);

            if (msgCharCode >= 65 && msgCharCode <= 90) {
                const msgIndex = msgCharCode - 65;
                const keyChar = keyUpper[keyIndex % keyUpper.length];
                const keyIndexValue = keyChar.charCodeAt(0) - 65;

                let resultIndex;

                if (isEncrypt) {
                    resultIndex = (msgIndex + keyIndexValue) % VigenereCipheringMachine.ALPHABET_SIZE;
                } else {
                    resultIndex = (msgIndex - keyIndexValue + VigenereCipheringMachine.ALPHABET_SIZE) % VigenereCipheringMachine.ALPHABET_SIZE;
                }

                result += VigenereCipheringMachine.ALPHABET[resultIndex];

                keyIndex++;

            } else {
                result += msgChar;
            }
        }

        if (!this.isDirect) {
            return result.split('').reverse().join('');
        }

        return result;
    }

    encrypt(message, key) {
        return this._cipher(message, key, true);
    }

    decrypt(encryptedMessage, key) {
        return this._cipher(encryptedMessage, key, false);
    }
}

module.exports = {
  directMachine: new VigenereCipheringMachine(),
  reverseMachine: new VigenereCipheringMachine(false),
  VigenereCipheringMachine,
};
