// Numbrix, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NywiYyI6NywiZyI6IjE1LDAsMCwwLDAsMjgsMCwwLDAsMCwwLDIwLDAsMCwwLDAsMCwwLDAsMCwwLDQ0LDAsMCwwLDAsMCwwLDAsMCw0OSwwLDEsMCwwLDAsNDcsMCwwLDAsMCwwLDQxLDAsMCwzOCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[33,2]] },
    // 2
    { hint: "No single step is left. 3 goes here.",
      set: [[40,3]] },
    // 3
    { hint: "No single step is left. 4 goes here.",
      set: [[39,4]] },
    // 4
    { hint: "No single step is left. 5 goes here.",
      set: [[38,5]] },
    // 5
    { hint: "No single step is left. 6 goes here.",
      set: [[31,6]] },
    // 6
    { hint: "7 must touch 6, and only one free cell does.",
      set: [[24,7]] },
    // 7
    { hint: "No single step is left. 8 goes here.",
      set: [[23,8]] },
    // 8
    { hint: "No single step is left. 9 goes here.",
      set: [[16,9]] },
    // 9
    { hint: "No single step is left. 10 goes here.",
      set: [[9,10]] },
    // 10
    { hint: "No single step is left. 11 goes here.",
      set: [[8,11]] },
    // 11
    { hint: "No single step is left. 12 goes here.",
      set: [[15,12]] },
    // 12
    { hint: "No single step is left. 13 goes here.",
      set: [[14,13]] },
    // 13
    { hint: "14 sits between 13 and 15. Only one free cell touches both.",
      set: [[7,14]] },
    // 14
    { hint: "16 must touch 15, and only one free cell does.",
      set: [[1,16]] },
    // 15
    { hint: "17 must touch 16, and only one free cell does.",
      set: [[2,17]] },
    // 16
    { hint: "18 must touch 17, and only one free cell does.",
      set: [[3,18]] },
    // 17
    { hint: "No single step is left. 19 goes here.",
      set: [[4,19]] },
    // 18
    { hint: "No single step is left. 21 goes here.",
      set: [[10,21]] },
    // 19
    { hint: "22 must touch 21, and only one free cell does.",
      set: [[17,22]] },
    // 20
    { hint: "23 must touch 22, and only one free cell does.",
      set: [[18,23]] },
    // 21
    { hint: "No single step is left. 24 goes here.",
      set: [[25,24]] },
    // 22
    { hint: "25 must touch 24, and only one free cell does.",
      set: [[26,25]] },
    // 23
    { hint: "No single step is left. 26 goes here.",
      set: [[19,26]] },
    // 24
    { hint: "27 sits between 26 and 28. Only one free cell touches both.",
      set: [[12,27]] },
    // 25
    { hint: "29 must touch 28, and only one free cell does.",
      set: [[6,29]] },
    // 26
    { hint: "30 must touch 29, and only one free cell does.",
      set: [[13,30]] },
    // 27
    { hint: "31 must touch 30, and only one free cell does.",
      set: [[20,31]] },
    // 28
    { hint: "32 must touch 31, and only one free cell does.",
      set: [[27,32]] },
    // 29
    { hint: "33 must touch 32, and only one free cell does.",
      set: [[34,33]] },
    // 30
    { hint: "34 must touch 33, and only one free cell does.",
      set: [[41,34]] },
    // 31
    { hint: "35 must touch 34, and only one free cell does.",
      set: [[48,35]] },
    // 32
    { hint: "36 must touch 35, and only one free cell does.",
      set: [[47,36]] },
    // 33
    { hint: "37 sits between 36 and 38. Only one free cell touches both.",
      set: [[46,37]] },
    // 34
    { hint: "39 must touch 38, and only one free cell does.",
      set: [[44,39]] },
    // 35
    { hint: "40 sits between 39 and 41. Only one free cell touches both.",
      set: [[43,40]] },
    // 36
    { hint: "42 must touch 41, and only one free cell does.",
      set: [[35,42]] },
    // 37
    { hint: "43 sits between 42 and 44. Only one free cell touches both.",
      set: [[28,43]] },
    // 38
    { hint: "45 must touch 44, and only one free cell does.",
      set: [[22,45]] },
    // 39
    { hint: "46 sits between 45 and 47. Only one free cell touches both.",
      set: [[29,46]] },
    // 40
    { hint: "48 sits between 47 and 49. Only one free cell touches both.",
      set: [[37,48]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
