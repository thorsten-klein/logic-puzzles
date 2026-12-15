// Numbrix, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAsNzQsMCwwLDAsMCwwLDAsMCw3MiwwLDAsMCwwLDAsMCwxMSwwLDAsMCw4MSwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwyMiwyNywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNjEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzOSwwLDAsMCwwLDUyLDAsMCwwLDAsMCwwLDU3LDAsMCwwLDAsMCwwLDM0LDAifX0',
  steps: [
    // 1
    { hint: "No single step is left. 2 goes here.",
      set: [[17,2]] },
    // 2
    { hint: "3 must touch 2, and only one free cell does.",
      set: [[8,3]] },
    // 3
    { hint: "4 must touch 3, and only one free cell does.",
      set: [[7,4]] },
    // 4
    { hint: "5 must touch 4, and only one free cell does.",
      set: [[6,5]] },
    // 5
    { hint: "No single step is left. 6 goes here.",
      set: [[5,6]] },
    // 6
    { hint: "No single step is left. 7 goes here.",
      set: [[4,7]] },
    // 7
    { hint: "No single step is left. 8 goes here.",
      set: [[13,8]] },
    // 8
    { hint: "No single step is left. 9 goes here.",
      set: [[14,9]] },
    // 9
    { hint: "10 sits between 9 and 11. Only one free cell touches both.",
      set: [[15,10]] },
    // 10
    { hint: "12 must touch 11, and only one free cell does.",
      set: [[25,12]] },
    // 11
    { hint: "13 must touch 12, and only one free cell does.",
      set: [[24,13]] },
    // 12
    { hint: "14 must touch 13, and only one free cell does.",
      set: [[23,14]] },
    // 13
    { hint: "No single step is left. 15 goes here.",
      set: [[22,15]] },
    // 14
    { hint: "No single step is left. 16 goes here.",
      set: [[21,16]] },
    // 15
    { hint: "No single step is left. 17 goes here.",
      set: [[30,17]] },
    // 16
    { hint: "No single step is left. 18 goes here.",
      set: [[31,18]] },
    // 17
    { hint: "No single step is left. 19 goes here.",
      set: [[40,19]] },
    // 18
    { hint: "No single step is left. 20 goes here.",
      set: [[41,20]] },
    // 19
    { hint: "No single step is left. 21 goes here.",
      set: [[32,21]] },
    // 20
    { hint: "23 must touch 22, and only one free cell does.",
      set: [[42,23]] },
    // 21
    { hint: "No single step is left. 24 goes here.",
      set: [[51,24]] },
    // 22
    { hint: "No single step is left. 25 goes here.",
      set: [[52,25]] },
    // 23
    { hint: "26 sits between 25 and 27. Only one free cell touches both.",
      set: [[43,26]] },
    // 24
    { hint: "28 must touch 27, and only one free cell does.",
      set: [[35,28]] },
    // 25
    { hint: "29 must touch 28, and only one free cell does.",
      set: [[44,29]] },
    // 26
    { hint: "30 must touch 29, and only one free cell does.",
      set: [[53,30]] },
    // 27
    { hint: "31 must touch 30, and only one free cell does.",
      set: [[62,31]] },
    // 28
    { hint: "No single step is left. 32 goes here.",
      set: [[71,32]] },
    // 29
    { hint: "No single step is left. 33 goes here.",
      set: [[80,33]] },
    // 30
    { hint: "No single step is left. 35 goes here.",
      set: [[78,35]] },
    // 31
    { hint: "No single step is left. 36 goes here.",
      set: [[69,36]] },
    // 32
    { hint: "No single step is left. 37 goes here.",
      set: [[70,37]] },
    // 33
    { hint: "38 sits between 37 and 39. Only one free cell touches both.",
      set: [[61,38]] },
    // 34
    { hint: "40 must touch 39, and only one free cell does.",
      set: [[59,40]] },
    // 35
    { hint: "No single step is left. 41 goes here.",
      set: [[50,41]] },
    // 36
    { hint: "42 must touch 41, and only one free cell does.",
      set: [[49,42]] },
    // 37
    { hint: "No single step is left. 43 goes here.",
      set: [[58,43]] },
    // 38
    { hint: "No single step is left. 44 goes here.",
      set: [[57,44]] },
    // 39
    { hint: "No single step is left. 45 goes here.",
      set: [[66,45]] },
    // 40
    { hint: "No single step is left. 46 goes here.",
      set: [[67,46]] },
    // 41
    { hint: "No single step is left. 47 goes here.",
      set: [[68,47]] },
    // 42
    { hint: "48 must touch 47, and only one free cell does.",
      set: [[77,48]] },
    // 43
    { hint: "49 must touch 48, and only one free cell does.",
      set: [[76,49]] },
    // 44
    { hint: "50 must touch 49, and only one free cell does.",
      set: [[75,50]] },
    // 45
    { hint: "51 sits between 50 and 52. Only one free cell touches both.",
      set: [[74,51]] },
    // 46
    { hint: "No single step is left. 53 goes here.",
      set: [[56,53]] },
    // 47
    { hint: "No single step is left. 54 goes here.",
      set: [[55,54]] },
    // 48
    { hint: "No single step is left. 55 goes here.",
      set: [[64,55]] },
    // 49
    { hint: "No single step is left. 56 goes here.",
      set: [[73,56]] },
    // 50
    { hint: "58 must touch 57, and only one free cell does.",
      set: [[63,58]] },
    // 51
    { hint: "59 must touch 58, and only one free cell does.",
      set: [[54,59]] },
    // 52
    { hint: "60 sits between 59 and 61. Only one free cell touches both.",
      set: [[45,60]] },
    // 53
    { hint: "No single step is left. 62 goes here.",
      set: [[47,62]] },
    // 54
    { hint: "No single step is left. 63 goes here.",
      set: [[48,63]] },
    // 55
    { hint: "64 must touch 63, and only one free cell does.",
      set: [[39,64]] },
    // 56
    { hint: "65 must touch 64, and only one free cell does.",
      set: [[38,65]] },
    // 57
    { hint: "No single step is left. 66 goes here.",
      set: [[29,66]] },
    // 58
    { hint: "67 must touch 66, and only one free cell does.",
      set: [[28,67]] },
    // 59
    { hint: "No single step is left. 68 goes here.",
      set: [[37,68]] },
    // 60
    { hint: "69 must touch 68, and only one free cell does.",
      set: [[36,69]] },
    // 61
    { hint: "70 must touch 69, and only one free cell does.",
      set: [[27,70]] },
    // 62
    { hint: "71 sits between 70 and 72. Only one free cell touches both.",
      set: [[18,71]] },
    // 63
    { hint: "No single step is left. 73 goes here.",
      set: [[0,73]] },
    // 64
    { hint: "No single step is left. 75 goes here.",
      set: [[2,75]] },
    // 65
    { hint: "No single step is left. 76 goes here.",
      set: [[3,76]] },
    // 66
    { hint: "77 must touch 76, and only one free cell does.",
      set: [[12,77]] },
    // 67
    { hint: "78 must touch 77, and only one free cell does.",
      set: [[11,78]] },
    // 68
    { hint: "79 must touch 78, and only one free cell does.",
      set: [[10,79]] },
    // 69
    { hint: "80 sits between 79 and 81. Only one free cell touches both.",
      set: [[19,80]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
