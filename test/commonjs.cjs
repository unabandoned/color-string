'use strict';

const assert = require('node:assert');
const {it} = require('node:test');
const colorString = require('@unabandoned/color-string');

it('require() returns the parser itself', async () => {
	assert.deepEqual(colorString.get('blue'), {model: 'rgb', value: [0, 0, 255, 1]});
	assert.equal(colorString.default, undefined);
	assert.equal((await import('@unabandoned/color-string')).default, colorString);
});

it('writes colors from an array, as color 3 and 4 call it', () => {
	assert.equal(colorString.to.hex([170, 187, 204, 1]), '#AABBCC');
	assert.equal(colorString.to.rgb([170, 187, 204, 0.5]), 'rgba(170, 187, 204, 0.5)');
	assert.equal(colorString.to.rgb.percent([255, 0, 0]), 'rgb(100%, 0%, 0%)');
	assert.equal(colorString.to.hsl([210, 25, 73]), 'hsl(210, 25%, 73%)');
	assert.equal(colorString.to.hwb([210, 67, 20, 1]), 'hwb(210, 67%, 20%)');
	assert.equal(colorString.to.keyword([0, 0, 255]), 'blue');
});
