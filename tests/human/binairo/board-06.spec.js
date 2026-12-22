// Binairo, board 06 (size 4, Special rule: rows and columns may repeat), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 6, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6OCwiZyI6IjAwMDAyMDAwMjAyMDAxMDAwMjAwMTAxMTAwMDAwMDAwMDEwMDAwMTAwMDIwMjAwMDAxMDIyMDAyMDAwMDAwMDAiLCJyIjoxfX0',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[9,1]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[41,2]] },
    // 3
    { hint: "Three 1s next to each other are not allowed.",
      set: [[21,2]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[36,1]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[37,2]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[28,2]] },
    // 7
    { hint: "Column 5 already has 4 0s. The rest are 1s.",
      set: [[12,1],[60,1]] },
    // 8
    { hint: "Three 1s next to each other are not allowed.",
      set: [[11,2]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[14,2]] },
    // 10
    { hint: "Row 2 already has 4 0s. The rest are 1s.",
      set: [[15,1]] },
    // 11
    { hint: "Three 0s next to each other are not allowed.",
      set: [[40,1]] },
    // 12
    { hint: "Three 0s next to each other are not allowed.",
      set: [[43,1]] },
    // 13
    { hint: "Three 0s next to each other are not allowed.",
      set: [[29,1]] },
    // 14
    { hint: "Three 0s next to each other are not allowed.",
      set: [[50,1]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[48,2]] },
    // 16
    { hint: "Row 7 already has 4 0s. The rest are 1s.",
      set: [[53,1],[54,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[30,2]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[46,2]] },
    // 19
    { hint: "Row 6 already has 4 0s. The rest are 1s.",
      set: [[45,1],[47,1]] },
    // 20
    { hint: "Column 6 already has 4 1s. The rest are 0s.",
      set: [[5,2],[61,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[3,1]] },
    // 22
    { hint: "Three 0s next to each other are not allowed.",
      set: [[6,1]] },
    // 23
    { hint: "Column 7 already has 4 1s. The rest are 0s.",
      set: [[62,2]] },
    // 24
    { hint: "Three 0s next to each other are not allowed.",
      set: [[63,1]] },
    // 25
    { hint: "Column 8 already has 4 1s. The rest are 0s.",
      set: [[7,2],[31,2],[39,2]] },
    // 26
    { hint: "Suppose A1 is a 0.\nThen B1 and C1 are 1s, since row 1 already has 4 0s. The rest are 1s.\nNow a rule is broken at B1, C1 and D1: Three 1s next to each other are not allowed.\nThat is not possible, so A1 must be a 1.",
      set: [[0,1]] },
    // 27
    { hint: "Suppose A3 is a 1.\nThen C3 and D3 are 0s, since row 3 already has 4 1s. The rest are 0s.\nNow a rule is broken at B3, C3 and D3: Three 1s next to each other are not allowed.\nThat is not possible, so A3 must be a 0.",
      set: [[16,2]] },
    // 28
    { hint: "Three 0s next to each other are not allowed.",
      set: [[24,1]] },
    // 29
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 30
    { hint: "Column 1 already has 4 0s. The rest are 1s.",
      set: [[56,1]] },
    // 31
    { hint: "Three 0s next to each other are not allowed.",
      set: [[18,1]] },
    // 32
    { hint: "Row 3 already has 4 1s. The rest are 0s.",
      set: [[19,2]] },
    // 33
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 34
    { hint: "Three 1s next to each other are not allowed.",
      set: [[35,2]] },
    // 35
    { hint: "Column 4 already has 4 0s. The rest are 1s.",
      set: [[59,1]] },
    // 36
    { hint: "Row 5 already has 4 0s. The rest are 1s.",
      set: [[34,1]] },
    // 37
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 38
    { hint: "Row 4 already has 4 0s. The rest are 1s.",
      set: [[25,1]] },
    // 39
    { hint: "Column 2 already has 4 1s. The rest are 0s.",
      set: [[1,2],[57,2]] },
    // 40
    { hint: "Row 1 already has 4 0s. The rest are 1s.",
      set: [[2,1]] },
    // 41
    { hint: "Column 3 already has 4 1s. The rest are 0s.",
      set: [[58,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
