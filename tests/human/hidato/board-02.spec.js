// Hidato, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwxMywwLDAsMCwwLDAsMCwxOSwwLDEsMCwwLDAsMTgsMCw4LDYsMjMsMCw5LDAsMCwyNSwwIn19',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[5,2]] },
    // 2
    { hint: "No single step is left. 3 goes here.",
      set: [[0,3]] },
    // 3
    { hint: "4 must touch 3, and only one free cell does.",
      set: [[6,4]] },
    // 4
    { hint: "No single step is left. 5 goes here.",
      set: [[12,5]] },
    // 5
    { hint: "No single step is left. 7 goes here.",
      set: [[21,7]] },
    // 6
    { hint: "10 must touch 9, and only one free cell does.",
      set: [[15,10]] },
    // 7
    { hint: "11 must touch 10, and only one free cell does.",
      set: [[11,11]] },
    // 8
    { hint: "12 sits between 11 and 13. Only one free cell touches both.",
      set: [[7,12]] },
    // 9
    { hint: "14 must touch 13, and only one free cell does.",
      set: [[2,14]] },
    // 10
    { hint: "15 must touch 14, and only one free cell does.",
      set: [[3,15]] },
    // 11
    { hint: "No single step is left. 16 goes here.",
      set: [[4,16]] },
    // 12
    { hint: "17 sits between 16 and 18. Only one free cell touches both.",
      set: [[9,17]] },
    // 13
    { hint: "20 must touch 19, and only one free cell does.",
      set: [[13,20]] },
    // 14
    { hint: "21 must touch 20, and only one free cell does.",
      set: [[19,21]] },
    // 15
    { hint: "22 sits between 21 and 23. Only one free cell touches both.",
      set: [[24,22]] },
    // 16
    { hint: "24 sits between 23 and 25. Only one free cell touches both.",
      set: [[22,24]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
