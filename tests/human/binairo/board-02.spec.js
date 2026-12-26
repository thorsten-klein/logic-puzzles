// Binairo, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6OCwiZyI6IjAwMDAwMDEwMDAwMDAwMDIwMjAyMjAwMDEwMDIxMDAyMDAwMDAwMDAyMDAwMTAxMDAwMTAwMDAwMjAwMDAwMDIifX0',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[48,1]] },
    // 2
    { hint: "Three 0s next to each other are not allowed.",
      set: [[18,1]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[21,1]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[11,1]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[35,1]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[36,2]] },
    // 7
    { hint: "Three 1s next to each other are not allowed.",
      set: [[45,2]] },
    // 8
    { hint: "Three 1s next to each other are not allowed.",
      set: [[49,2]] },
    // 9
    { hint: "Three 0s next to each other are not allowed.",
      set: [[23,1]] },
    // 10
    { hint: "Three 1s next to each other are not allowed.",
      set: [[22,2]] },
    // 11
    { hint: "Row 3 already has 4 0s. The rest are 1s.",
      set: [[16,1]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[8,2]] },
    // 13
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 14
    { hint: "Column 1 already has 4 0s. The rest are 1s.",
      set: [[0,1]] },
    // 15
    { hint: "Suppose H1 is a 0.\nThen H5, H6 and H7 are 1s, since column 8 already has 4 0s. The rest are 1s.\nNow a rule is broken at H5, H6 and H7: Three 1s next to each other are not allowed. So H1 is a 1.",
      set: [[7,1]] },
    // 16
    { hint: "Three 1s next to each other are not allowed.",
      set: [[5,2]] },
    // 17
    { hint: "Suppose B1 is a 1.\nThen C1, D1 and E1 are 0s, since row 1 already has 4 1s. The rest are 0s.\nNow a rule is broken at C1, D1 and E1: Three 0s next to each other are not allowed. So B1 is a 0.",
      set: [[1,2]] },
    // 18
    { hint: "Three 0s next to each other are not allowed.",
      set: [[9,1]] },
    // 19
    { hint: "Three 1s next to each other are not allowed.",
      set: [[10,2]] },
    // 20
    { hint: "Suppose C1 is a 1.\nThen D1 and E1 are 0s, since row 1 already has 4 1s. The rest are 0s.\nNow a rule is broken at D1, E1 and F1: Three 0s next to each other are not allowed. So C1 is a 0.",
      set: [[2,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[3,1]] },
    // 22
    { hint: "Row 1 already has 4 1s. The rest are 0s.",
      set: [[4,2]] },
    // 23
    { hint: "Three 0s next to each other are not allowed.",
      set: [[12,1]] },
    // 24
    { hint: "Three 1s next to each other are not allowed.",
      set: [[13,2]] },
    // 25
    { hint: "Row 2 already has 4 0s. The rest are 1s.",
      set: [[14,1]] },
    // 26
    { hint: "Suppose F7 is a 0.\nThen F4, F5 and F8 are 1s, since column 6 already has 4 0s. The rest are 1s.\nNow a rule is broken at F3, F4 and F5: Three 1s next to each other are not allowed. So F7 is a 1.",
      set: [[53,1]] },
    // 27
    { hint: "Suppose G7 is a 1.\nThen G4, G5 and G8 are 0s, since column 7 already has 4 1s. The rest are 0s.\nNow a rule is broken at G3, G4 and G5: Three 0s next to each other are not allowed. So G7 is a 0.",
      set: [[54,2]] },
    // 28
    { hint: "Suppose H7 is a 1.\nThen D7 and E7 are 0s, since row 7 already has 4 1s. The rest are 0s.\nNow row 7 is the same as another row. So H7 is a 0.",
      set: [[55,2]] },
    // 29
    { hint: "Column 8 already has 4 0s. The rest are 1s.",
      set: [[39,1],[47,1]] },
    // 30
    { hint: "Suppose D6 is a 1.\nThen B6 and C6 are 0s, since row 6 already has 4 1s. The rest are 0s.\nNow a rule is broken at A6, B6 and C6: Three 0s next to each other are not allowed. So D6 is a 0.",
      set: [[43,2]] },
    // 31
    { hint: "Suppose B8 is a 0.\nThen B4, B5 and B6 are 1s, since column 2 already has 4 0s. The rest are 1s.\nNow a rule is broken at B4, B5 and B6: Three 1s next to each other are not allowed. So B8 is a 1.",
      set: [[57,1]] },
    // 32
    { hint: "Suppose F8 is a 0.\nThen F4 and F5 are 1s, since column 6 already has 4 0s. The rest are 1s.\nNow a rule is broken at F3, F4 and F5: Three 1s next to each other are not allowed. So F8 is a 1.",
      set: [[61,1]] },
    // 33
    { hint: "Suppose G8 is a 1.\nThen G4 and G5 are 0s, since column 7 already has 4 1s. The rest are 0s.\nNow a rule is broken at G3, G4 and G5: Three 0s next to each other are not allowed. So G8 is a 0.",
      set: [[62,2]] },
    // 34
    { hint: "Suppose C8 is a 0.\nThen D8 and E8 are 1s, since row 8 already has 4 0s. The rest are 1s.\nNow a rule is broken at D8, E8 and F8: Three 1s next to each other are not allowed. So C8 is a 1.",
      set: [[58,1]] },
    // 35
    { hint: "Three 1s next to each other are not allowed.",
      set: [[42,2]] },
    // 36
    { hint: "Row 6 already has 4 0s. The rest are 1s.",
      set: [[41,1]] },
    // 37
    { hint: "Three 1s next to each other are not allowed.",
      set: [[59,2]] },
    // 38
    { hint: "Column 4 already has 4 0s. The rest are 1s.",
      set: [[51,1]] },
    // 39
    { hint: "Row 7 already has 4 1s. The rest are 0s.",
      set: [[52,2]] },
    // 40
    { hint: "Column 5 already has 4 0s. The rest are 1s.",
      set: [[60,1]] },
    // 41
    { hint: "Suppose B4 is a 1.\nThen B5 is a 0, since column 2 already has 4 1s. The rest are 0s.\nNow column 5 is the same as another column. So B4 is a 0.",
      set: [[25,2]] },
    // 42
    { hint: "Column 2 already has 4 0s. The rest are 1s.",
      set: [[33,1]] },
    // 43
    { hint: "Three 0s next to each other are not allowed.",
      set: [[26,1]] },
    // 44
    { hint: "Column 3 already has 4 1s. The rest are 0s.",
      set: [[34,2]] },
    // 45
    { hint: "Suppose F4 is a 1.\nThen F5 is a 0, since column 6 already has 4 1s. The rest are 0s.\nNow column 6 is the same as another column. So F4 is a 0.",
      set: [[29,2]] },
    // 46
    { hint: "Row 4 already has 4 0s. The rest are 1s.",
      set: [[30,1]] },
    // 47
    { hint: "Column 6 already has 4 0s. The rest are 1s.",
      set: [[37,1]] },
    // 48
    { hint: "Row 5 already has 4 1s. The rest are 0s.",
      set: [[38,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
