// Hidato, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwwLDAsMCwwLDgsMCwwLDAsMSwwLDUsMCwwLDE2LDAifX0',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[6,2]] },
    // 2
    { hint: "No single step is left. 3 goes here.",
      set: [[3,3]] },
    // 3
    { hint: "4 sits between 3 and 5. Only one free cell touches both.",
      set: [[7,4]] },
    // 4
    { hint: "No single step is left. 6 goes here.",
      set: [[15,6]] },
    // 5
    { hint: "7 sits between 6 and 8. Only one free cell touches both.",
      set: [[10,7]] },
    // 6
    { hint: "15 must touch 16, and only one free cell does.",
      set: [[13,15]] },
    // 7
    { hint: "No single step is left. 9 goes here.",
      set: [[2,9]] },
    // 8
    { hint: "10 must touch 9, and only one free cell does.",
      set: [[1,10]] },
    // 9
    { hint: "No single step is left. 11 goes here.",
      set: [[0,11]] },
    // 10
    { hint: "12 must touch 11, and only one free cell does.",
      set: [[4,12]] },
    // 11
    { hint: "13 must touch 12, and only one free cell does.",
      set: [[8,13]] },
    // 12
    { hint: "14 sits between 13 and 15. Only one free cell touches both.",
      set: [[12,14]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
