// Hidato, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMzYsMCwzOCw0MCwwLDAsMCwwLDUyLDAsMzcsMCw0MSwwLDAsMCw1Myw1MSwwLDAsMjksMCw0NCwwLDAsMCwwLDAsMjcsMzAsNDUsNDcsNzgsMCw2MCwwLDAsMCwyMywwLDc5LDgxLDAsNjEsNjMsMCwwLDAsMjEsMCwwLDAsNjUsMCwxLDAsMCwwLDE3LDczLDAsNjYsMCw0LDcsMCwwLDAsMCwwLDcxLDAsNiwwLDgsMCwxMCwxMywxMiwwLDY5In19',
  steps: [
    // 1
    { hint: "5 sits between 4 and 6. Only one free cell touches both.",
      set: [[73,5]] },
    // 2
    { hint: "3 must touch 4, and only one free cell does.",
      set: [[55,3]] },
    // 3
    { hint: "11 sits between 10 and 12. Only one free cell touches both.",
      set: [[68,11]] },
    // 4
    { hint: "28 sits between 27 and 29. Only one free cell touches both.",
      set: [[19,28]] },
    // 5
    { hint: "39 sits between 38 and 40. Only one free cell touches both.",
      set: [[11,39]] },
    // 6
    { hint: "64 sits between 63 and 65. Only one free cell touches both.",
      set: [[53,64]] },
    // 7
    { hint: "62 sits between 61 and 63. Only one free cell touches both.",
      set: [[35,62]] },
    // 8
    { hint: "No single step is left. 2 goes here.",
      set: [[45,2]] },
    // 9
    { hint: "No single step is left. 9 goes here.",
      set: [[75,9]] },
    // 10
    { hint: "No single step is left. 14 goes here.",
      set: [[67,14]] },
    // 11
    { hint: "No single step is left. 15 goes here.",
      set: [[57,15]] },
    // 12
    { hint: "No single step is left. 16 goes here.",
      set: [[49,16]] },
    // 13
    { hint: "80 sits between 79 and 81. Only one free cell touches both.",
      set: [[50,80]] },
    // 14
    { hint: "18 must touch 17, and only one free cell does.",
      set: [[66,18]] },
    // 15
    { hint: "No single step is left. 19 goes here.",
      set: [[65,19]] },
    // 16
    { hint: "20 sits between 19 and 21. Only one free cell touches both.",
      set: [[56,20]] },
    // 17
    { hint: "No single step is left. 22 goes here.",
      set: [[39,22]] },
    // 18
    { hint: "46 sits between 45 and 47. Only one free cell touches both.",
      set: [[21,46]] },
    // 19
    { hint: "31 must touch 30, and only one free cell does.",
      set: [[37,31]] },
    // 20
    { hint: "48 must touch 47, and only one free cell does.",
      set: [[23,48]] },
    // 21
    { hint: "No single step is left. 24 goes here.",
      set: [[47,24]] },
    // 22
    { hint: "25 must touch 24, and only one free cell does.",
      set: [[46,25]] },
    // 23
    { hint: "26 sits between 25 and 27. Only one free cell touches both.",
      set: [[36,26]] },
    // 24
    { hint: "32 must touch 31, and only one free cell does.",
      set: [[27,32]] },
    // 25
    { hint: "33 must touch 32, and only one free cell does.",
      set: [[18,33]] },
    // 26
    { hint: "34 must touch 33, and only one free cell does.",
      set: [[9,34]] },
    // 27
    { hint: "35 sits between 34 and 36. Only one free cell touches both.",
      set: [[1,35]] },
    // 28
    { hint: "No single step is left. 42 goes here.",
      set: [[4,42]] },
    // 29
    { hint: "No single step is left. 43 goes here.",
      set: [[13,43]] },
    // 30
    { hint: "No single step is left. 49 goes here.",
      set: [[15,49]] },
    // 31
    { hint: "No single step is left. 50 goes here.",
      set: [[7,50]] },
    // 32
    { hint: "No single step is left. 54 goes here.",
      set: [[6,54]] },
    // 33
    { hint: "No single step is left. 55 goes here.",
      set: [[5,55]] },
    // 34
    { hint: "56 must touch 55, and only one free cell does.",
      set: [[14,56]] },
    // 35
    { hint: "57 must touch 56, and only one free cell does.",
      set: [[24,57]] },
    // 36
    { hint: "No single step is left. 58 goes here.",
      set: [[25,58]] },
    // 37
    { hint: "No single step is left. 59 goes here.",
      set: [[26,59]] },
    // 38
    { hint: "No single step is left. 67 goes here.",
      set: [[62,67]] },
    // 39
    { hint: "68 sits between 67 and 69. Only one free cell touches both.",
      set: [[71,68]] },
    // 40
    { hint: "70 sits between 69 and 71. Only one free cell touches both.",
      set: [[79,70]] },
    // 41
    { hint: "No single step is left. 72 goes here.",
      set: [[69,72]] },
    // 42
    { hint: "No single step is left. 74 goes here.",
      set: [[60,74]] },
    // 43
    { hint: "75 must touch 74, and only one free cell does.",
      set: [[51,75]] },
    // 44
    { hint: "76 must touch 75, and only one free cell does.",
      set: [[42,76]] },
    // 45
    { hint: "77 sits between 76 and 78. Only one free cell touches both.",
      set: [[33,77]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
