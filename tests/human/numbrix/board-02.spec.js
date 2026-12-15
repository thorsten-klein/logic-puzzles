// Numbrix, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwyNSwwLDUsMCwwLDAsMCwwLDEsMjIsMTcsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[21,2]] },
    // 2
    { hint: "No single step is left. 3 goes here.",
      set: [[20,3]] },
    // 3
    { hint: "4 sits between 3 and 5. Only one free cell touches both.",
      set: [[15,4]] },
    // 4
    { hint: "No single step is left. 6 goes here.",
      set: [[11,6]] },
    // 5
    { hint: "No single step is left. 7 goes here.",
      set: [[6,7]] },
    // 6
    { hint: "No single step is left. 8 goes here.",
      set: [[5,8]] },
    // 7
    { hint: "9 must touch 8, and only one free cell does.",
      set: [[0,9]] },
    // 8
    { hint: "10 must touch 9, and only one free cell does.",
      set: [[1,10]] },
    // 9
    { hint: "11 must touch 10, and only one free cell does.",
      set: [[2,11]] },
    // 10
    { hint: "No single step is left. 12 goes here.",
      set: [[3,12]] },
    // 11
    { hint: "13 must touch 12, and only one free cell does.",
      set: [[4,13]] },
    // 12
    { hint: "14 must touch 13, and only one free cell does.",
      set: [[9,14]] },
    // 13
    { hint: "15 must touch 14, and only one free cell does.",
      set: [[14,15]] },
    // 14
    { hint: "No single step is left. 16 goes here.",
      set: [[13,16]] },
    // 15
    { hint: "24 must touch 25, and only one free cell does.",
      set: [[7,24]] },
    // 16
    { hint: "23 sits between 22 and 24. Only one free cell touches both.",
      set: [[12,23]] },
    // 17
    { hint: "21 must touch 22, and only one free cell does.",
      set: [[22,21]] },
    // 18
    { hint: "20 must touch 21, and only one free cell does.",
      set: [[23,20]] },
    // 19
    { hint: "18 must touch 17, and only one free cell does.",
      set: [[19,18]] },
    // 20
    { hint: "19 sits between 18 and 20. Only one free cell touches both.",
      set: [[24,19]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
