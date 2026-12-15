// Numbrix, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAsMCwwLDAsMCwwLDIxLDAsMCw1MywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMTQsMCwwLDAsMCwwLDAsNjQsMCwwLDAsMCw1NiwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsNSwyOCwwLDM5LDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[51,2]] },
    // 2
    { hint: "No single step is left. 3 goes here.",
      set: [[52,3]] },
    // 3
    { hint: "4 sits between 3 and 5. Only one free cell touches both.",
      set: [[53,4]] },
    // 4
    { hint: "No single step is left. 6 goes here.",
      set: [[46,6]] },
    // 5
    { hint: "No single step is left. 7 goes here.",
      set: [[45,7]] },
    // 6
    { hint: "No single step is left. 8 goes here.",
      set: [[44,8]] },
    // 7
    { hint: "9 must touch 8, and only one free cell does.",
      set: [[36,9]] },
    // 8
    { hint: "No single step is left. 10 goes here.",
      set: [[37,10]] },
    // 9
    { hint: "No single step is left. 11 goes here.",
      set: [[38,11]] },
    // 10
    { hint: "No single step is left. 12 goes here.",
      set: [[30,12]] },
    // 11
    { hint: "No single step is left. 13 goes here.",
      set: [[29,13]] },
    // 12
    { hint: "No single step is left. 15 goes here.",
      set: [[22,15]] },
    // 13
    { hint: "No single step is left. 16 goes here.",
      set: [[14,16]] },
    // 14
    { hint: "No single step is left. 17 goes here.",
      set: [[13,17]] },
    // 15
    { hint: "No single step is left. 18 goes here.",
      set: [[12,18]] },
    // 16
    { hint: "No single step is left. 19 goes here.",
      set: [[4,19]] },
    // 17
    { hint: "20 sits between 19 and 21. Only one free cell touches both.",
      set: [[5,20]] },
    // 18
    { hint: "22 must touch 21, and only one free cell does.",
      set: [[7,22]] },
    // 19
    { hint: "23 must touch 22, and only one free cell does.",
      set: [[15,23]] },
    // 20
    { hint: "24 must touch 23, and only one free cell does.",
      set: [[23,24]] },
    // 21
    { hint: "25 must touch 24, and only one free cell does.",
      set: [[31,25]] },
    // 22
    { hint: "26 must touch 25, and only one free cell does.",
      set: [[39,26]] },
    // 23
    { hint: "27 sits between 26 and 28. Only one free cell touches both.",
      set: [[47,27]] },
    // 24
    { hint: "29 must touch 28, and only one free cell does.",
      set: [[63,29]] },
    // 25
    { hint: "30 must touch 29, and only one free cell does.",
      set: [[62,30]] },
    // 26
    { hint: "31 must touch 30, and only one free cell does.",
      set: [[61,31]] },
    // 27
    { hint: "32 must touch 31, and only one free cell does.",
      set: [[60,32]] },
    // 28
    { hint: "33 must touch 32, and only one free cell does.",
      set: [[59,33]] },
    // 29
    { hint: "34 must touch 33, and only one free cell does.",
      set: [[58,34]] },
    // 30
    { hint: "35 must touch 34, and only one free cell does.",
      set: [[50,35]] },
    // 31
    { hint: "No single step is left. 36 goes here.",
      set: [[42,36]] },
    // 32
    { hint: "No single step is left. 37 goes here.",
      set: [[41,37]] },
    // 33
    { hint: "38 sits between 37 and 39. Only one free cell touches both.",
      set: [[49,38]] },
    // 34
    { hint: "40 must touch 39, and only one free cell does.",
      set: [[56,40]] },
    // 35
    { hint: "41 must touch 40, and only one free cell does.",
      set: [[48,41]] },
    // 36
    { hint: "42 must touch 41, and only one free cell does.",
      set: [[40,42]] },
    // 37
    { hint: "43 must touch 42, and only one free cell does.",
      set: [[32,43]] },
    // 38
    { hint: "44 must touch 43, and only one free cell does.",
      set: [[24,44]] },
    // 39
    { hint: "No single step is left. 45 goes here.",
      set: [[16,45]] },
    // 40
    { hint: "No single step is left. 46 goes here.",
      set: [[8,46]] },
    // 41
    { hint: "47 must touch 46, and only one free cell does.",
      set: [[0,47]] },
    // 42
    { hint: "48 must touch 47, and only one free cell does.",
      set: [[1,48]] },
    // 43
    { hint: "49 must touch 48, and only one free cell does.",
      set: [[2,49]] },
    // 44
    { hint: "No single step is left. 50 goes here.",
      set: [[3,50]] },
    // 45
    { hint: "51 must touch 50, and only one free cell does.",
      set: [[11,51]] },
    // 46
    { hint: "52 sits between 51 and 53. Only one free cell touches both.",
      set: [[10,52]] },
    // 47
    { hint: "54 must touch 53, and only one free cell does.",
      set: [[17,54]] },
    // 48
    { hint: "55 sits between 54 and 56. Only one free cell touches both.",
      set: [[25,55]] },
    // 49
    { hint: "57 must touch 56, and only one free cell does.",
      set: [[34,57]] },
    // 50
    { hint: "No single step is left. 58 goes here.",
      set: [[35,58]] },
    // 51
    { hint: "59 must touch 58, and only one free cell does.",
      set: [[27,59]] },
    // 52
    { hint: "63 must touch 64, and only one free cell does.",
      set: [[20,63]] },
    // 53
    { hint: "62 must touch 63, and only one free cell does.",
      set: [[19,62]] },
    // 54
    { hint: "60 must touch 59, and only one free cell does.",
      set: [[26,60]] },
    // 55
    { hint: "61 sits between 60 and 62. Only one free cell touches both.",
      set: [[18,61]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
