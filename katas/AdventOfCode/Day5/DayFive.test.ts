import test from 'node:test';
import assert from 'node:assert/strict';

import { microwaveButtonSum } from './DayFive.ts';

test('returns 4268 for [9] [*9] [/2] [1->9] [oct] [bksp]', ()=> {
    const input :string = '[9] [*9] [/2] [1->9] [oct] [bksp]';
    
    assert.deepEqual(microwaveButtonSum(input, 3), 4268);
});

// test('returns what I need for [bksp] [0->3] [*6] [7] [oct] [*8] [1] [1->9] [/2]', ()=> {
//     const input :string = '[bksp] [0->3] [*6] [7] [oct] [*8] [1] [1->9] [/2]';
    
//     assert.deepEqual(microwaveButtonSum(input, 3), 1);
// });

// test('returns what I need for [bksp] [0->3] [*6] [7] [oct] [*8] [1] [1->9] [/2]', ()=> {
//     const input :string = '[bksp] [0->3] [*6] [7] [oct] [*8] [1] [1->9] [/2]';
    
//     assert.deepEqual(microwaveButtonSum(input, Infinity, 9999), 1);
// });