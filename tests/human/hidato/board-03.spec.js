// Hidato, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMTMsMCwxMSw3LDUsMCwwLDAsMTUsMCw4LDAsNDQsMCwxOCwwLDE2LDAsMCwwLDEsMCwyMiwwLDQ2LDAsMCw0MSwyMywwLDAsMCw0OSwwLDMzLDAsMjcsMCwwLDAsMCwwLDI2LDAsMjgsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "6 sits between 5 and 7. Only one free cell touches both.",
      set: [[11,6]] },
    // 2
    { hint: "4 must touch 5, and only one free cell does.",
      set: [[5,4]] },
    // 3
    { hint: "12 sits between 11 and 13. Only one free cell touches both.",
      set: [[1,12]] },
    // 4
    { hint: "10 must touch 11, and only one free cell does.",
      set: [[9,10]] },
    // 5
    { hint: "9 sits between 8 and 10. Only one free cell touches both.",
      set: [[17,9]] },
    // 6
    { hint: "14 sits between 13 and 15. Only one free cell touches both.",
      set: [[7,14]] },
    // 7
    { hint: "17 sits between 16 and 18. Only one free cell touches both.",
      set: [[15,17]] },
    // 8
    { hint: "19 must touch 18, and only one free cell does.",
      set: [[21,19]] },
    // 9
    { hint: "20 must touch 19, and only one free cell does.",
      set: [[29,20]] },
    // 10
    { hint: "24 must touch 23, and only one free cell does.",
      set: [[35,24]] },
    // 11
    { hint: "25 sits between 24 and 26. Only one free cell touches both.",
      set: [[43,25]] },
    // 12
    { hint: "45 sits between 44 and 46. Only one free cell touches both.",
      set: [[18,45]] },
    // 13
    { hint: "No single step is left. 2 goes here.",
      set: [[13,2]] },
    // 14
    { hint: "3 sits between 2 and 4. Only one free cell touches both.",
      set: [[6,3]] },
    // 15
    { hint: "43 must touch 44, and only one free cell does.",
      set: [[19,43]] },
    // 16
    { hint: "42 sits between 41 and 43. Only one free cell touches both.",
      set: [[26,42]] },
    // 17
    { hint: "40 must touch 41, and only one free cell does.",
      set: [[33,40]] },
    // 18
    { hint: "No single step is left. 21 goes here.",
      set: [[23,21]] },
    // 19
    { hint: "No single step is left. 29 goes here.",
      set: [[37,29]] },
    // 20
    { hint: "No single step is left. 30 goes here.",
      set: [[45,30]] },
    // 21
    { hint: "No single step is left. 31 goes here.",
      set: [[46,31]] },
    // 22
    { hint: "32 sits between 31 and 33. Only one free cell touches both.",
      set: [[40,32]] },
    // 23
    { hint: "34 must touch 33, and only one free cell does.",
      set: [[41,34]] },
    // 24
    { hint: "No single step is left. 35 goes here.",
      set: [[48,35]] },
    // 25
    { hint: "36 must touch 35, and only one free cell does.",
      set: [[47,36]] },
    // 26
    { hint: "37 must touch 36, and only one free cell does.",
      set: [[39,37]] },
    // 27
    { hint: "39 must touch 40, and only one free cell does.",
      set: [[25,39]] },
    // 28
    { hint: "38 sits between 37 and 39. Only one free cell touches both.",
      set: [[31,38]] },
    // 29
    { hint: "47 must touch 46, and only one free cell does.",
      set: [[30,47]] },
    // 30
    { hint: "48 sits between 47 and 49. Only one free cell touches both.",
      set: [[38,48]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
