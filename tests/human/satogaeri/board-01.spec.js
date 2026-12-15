// Satogaeri, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test } = require('@playwright/test');
const { boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo0LCJjIjo0LCJwIjpbWzE0LDMsMF0sWzMsMCwwXSxbMSwzLDBdXSwieCI6IjAyMDIwMDAxMDIwMjAwMDEwMjAyMDIwMTAyMDIwMjAxIn19',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,13]] },
  ],
});

test.describe(board.title, board.tests);
