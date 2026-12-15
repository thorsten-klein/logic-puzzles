// Hidato, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMzEsMCwyOCwwLDAsMjUsMjIsMCwwLDMyLDMzLDAsMjQsMCwxOSwyMCwwLDM2LDAsMCw2NCwxNiwxNywwLDAsMCwwLDYyLDAsMCwxNCwxMiwzOSwwLDMsMCw2MCwwLDAsMCwwLDAsNCwwLDU5LDAsMCw1NCwwLDEsMCwwLDksMCwwLDAsMCwwLDQ3LDgsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "2 sits between 1 and 3. Only one free cell touches both.",
      set: [[41,2]] },
    // 2
    { hint: "15 sits between 14 and 16. Only one free cell touches both.",
      set: [[29,15]] },
    // 3
    { hint: "21 sits between 20 and 22. Only one free cell touches both.",
      set: [[7,21]] },
    // 4
    { hint: "23 sits between 22 and 24. Only one free cell touches both.",
      set: [[13,23]] },
    // 5
    { hint: "18 sits between 17 and 19. Only one free cell touches both.",
      set: [[23,18]] },
    // 6
    { hint: "26 must touch 25, and only one free cell does.",
      set: [[4,26]] },
    // 7
    { hint: "No single step is left. 5 goes here.",
      set: [[35,5]] },
    // 8
    { hint: "61 sits between 60 and 62. Only one free cell touches both.",
      set: [[28,61]] },
    // 9
    { hint: "63 sits between 62 and 64. Only one free cell touches both.",
      set: [[19,63]] },
    // 10
    { hint: "No single step is left. 6 goes here.",
      set: [[43,6]] },
    // 11
    { hint: "No single step is left. 7 goes here.",
      set: [[50,7]] },
    // 12
    { hint: "No single step is left. 10 goes here.",
      set: [[45,10]] },
    // 13
    { hint: "11 sits between 10 and 12. Only one free cell touches both.",
      set: [[38,11]] },
    // 14
    { hint: "13 sits between 12 and 14. Only one free cell touches both.",
      set: [[39,13]] },
    // 15
    { hint: "No single step is left. 27 goes here.",
      set: [[3,27]] },
    // 16
    { hint: "No single step is left. 29 goes here.",
      set: [[1,29]] },
    // 17
    { hint: "30 sits between 29 and 31. Only one free cell touches both.",
      set: [[8,30]] },
    // 18
    { hint: "No single step is left. 34 goes here.",
      set: [[11,34]] },
    // 19
    { hint: "35 sits between 34 and 36. Only one free cell touches both.",
      set: [[18,35]] },
    // 20
    { hint: "No single step is left. 37 goes here.",
      set: [[16,37]] },
    // 21
    { hint: "No single step is left. 38 goes here.",
      set: [[24,38]] },
    // 22
    { hint: "No single step is left. 40 goes here.",
      set: [[25,40]] },
    // 23
    { hint: "No single step is left. 41 goes here.",
      set: [[26,41]] },
    // 24
    { hint: "42 must touch 41, and only one free cell does.",
      set: [[33,42]] },
    // 25
    { hint: "43 must touch 42, and only one free cell does.",
      set: [[40,43]] },
    // 26
    { hint: "44 must touch 43, and only one free cell does.",
      set: [[48,44]] },
    // 27
    { hint: "No single step is left. 45 goes here.",
      set: [[56,45]] },
    // 28
    { hint: "46 sits between 45 and 47. Only one free cell touches both.",
      set: [[57,46]] },
    // 29
    { hint: "48 must touch 47, and only one free cell does.",
      set: [[51,48]] },
    // 30
    { hint: "49 must touch 48, and only one free cell does.",
      set: [[60,49]] },
    // 31
    { hint: "No single step is left. 50 goes here.",
      set: [[61,50]] },
    // 32
    { hint: "No single step is left. 51 goes here.",
      set: [[62,51]] },
    // 33
    { hint: "No single step is left. 52 goes here.",
      set: [[63,52]] },
    // 34
    { hint: "No single step is left. 53 goes here.",
      set: [[55,53]] },
    // 35
    { hint: "No single step is left. 55 goes here.",
      set: [[54,55]] },
    // 36
    { hint: "No single step is left. 56 goes here.",
      set: [[53,56]] },
    // 37
    { hint: "57 must touch 56, and only one free cell does.",
      set: [[46,57]] },
    // 38
    { hint: "58 sits between 57 and 59. Only one free cell touches both.",
      set: [[37,58]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
