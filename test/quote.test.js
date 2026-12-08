import test from 'node:test';
import assert from 'node:assert/strict';
import {quoteDelivery} from '../quote.js';
test('base delivery fee',()=>assert.equal(quoteDelivery(0),500));
test('distance price',()=>assert.equal(quoteDelivery(4),1000));
test('invalid distance',()=>assert.throws(()=>quoteDelivery(-1),RangeError));
