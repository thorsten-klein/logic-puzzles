// Numbrix, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDE2LDEsMCwwLDAsNCwwIn19',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[11,2]] },
    // 2
    { hint: "3 sits between 2 and 4. Only one free cell touches both.",
      set: [[15,3]] },
    // 3
    { hint: "5 must touch 4, and only one free cell does.",
      set: [[13,5]] },
    // 4
    { hint: "6 must touch 5, and only one free cell does.",
      set: [[12,6]] },
    // 5
    { hint: "7 must touch 6, and only one free cell does.",
      set: [[8,7]] },
    // 6
    { hint: "8 must touch 7, and only one free cell does.",
      set: [[4,8]] },
    // 7
    { hint: "15 must touch 16, and only one free cell does.",
      set: [[5,15]] },
    // 8
    { hint: "9 must touch 8, and only one free cell does.",
      set: [[0,9]] },
    // 9
    { hint: "10 must touch 9, and only one free cell does.",
      set: [[1,10]] },
    // 10
    { hint: "11 must touch 10, and only one free cell does.",
      set: [[2,11]] },
    // 11
    { hint: "14 must touch 15, and only one free cell does.",
      set: [[6,14]] },
    // 12
    { hint: "12 must touch 11, and only one free cell does.",
      set: [[3,12]] },
    // 13
    { hint: "13 sits between 12 and 14. Only one free cell touches both.",
      set: [[7,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
