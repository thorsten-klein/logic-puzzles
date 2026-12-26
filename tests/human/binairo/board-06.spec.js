// Binairo, board 06 (size 4, Special rule: rows and columns may repeat), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 6, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6OCwiZyI6IjAwMjAwMjAyMDAxMTAwMDAyMTAwMDAyMDAwMjAwMDIyMDAwMDEwMDAwMTAxMDAwMDAwMDAxMTAxMDEwMDAwMDAiLCJyIjoxfX0',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[6,1]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[9,2]] },
    // 3
    { hint: "Three 1s next to each other are not allowed.",
      set: [[12,2]] },
    // 4
    { hint: "Three 1s next to each other are not allowed.",
      set: [[49,2]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[29,1]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[44,2]] },
    // 7
    { hint: "Three 1s next to each other are not allowed.",
      set: [[42,2]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[34,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[35,2]] },
    // 10
    { hint: "Three 1s next to each other are not allowed.",
      set: [[51,2]] },
    // 11
    { hint: "Three 0s next to each other are not allowed.",
      set: [[50,1]] },
    // 12
    { hint: "Row 7 already has 4 1s. The rest are 0s.",
      set: [[48,2],[54,2]] },
    // 13
    { hint: "Three 0s next to each other are not allowed.",
      set: [[14,1]] },
    // 14
    { hint: "Three 0s next to each other are not allowed.",
      set: [[38,1]] },
    // 15
    { hint: "Three 1s next to each other are not allowed.",
      set: [[37,2]] },
    // 16
    { hint: "Suppose A4 is a 0.\nThen B4, D4 and E4 are 1s, since row 4 already has 4 0s. The rest are 1s.\nNow a rule is broken at D4, E4 and F4: Three 1s next to each other are not allowed. So A4 is a 1.",
      set: [[24,1]] },
    // 17
    { hint: "Suppose B4 is a 0.\nThen D4 and E4 are 1s, since row 4 already has 4 0s. The rest are 1s.\nNow a rule is broken at D4, E4 and F4: Three 1s next to each other are not allowed. So B4 is a 1.",
      set: [[25,1]] },
    // 18
    { hint: "Column 2 already has 4 1s. The rest are 0s.",
      set: [[1,2],[33,2]] },
    // 19
    { hint: "Row 1 already has 4 0s. The rest are 1s.",
      set: [[0,1],[3,1],[4,1]] },
    // 20
    { hint: "Three 1s next to each other are not allowed.",
      set: [[19,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 22
    { hint: "Row 4 already has 4 1s. The rest are 0s.",
      set: [[28,2]] },
    // 23
    { hint: "Column 4 already has 4 1s. The rest are 0s.",
      set: [[59,2]] },
    // 24
    { hint: "Three 0s next to each other are not allowed.",
      set: [[20,1]] },
    // 25
    { hint: "Column 5 already has 4 1s. The rest are 0s.",
      set: [[60,2]] },
    // 26
    { hint: "Three 0s next to each other are not allowed.",
      set: [[58,1]] },
    // 27
    { hint: "Column 3 already has 4 1s. The rest are 0s.",
      set: [[18,2]] },
    // 28
    { hint: "Row 3 already has 4 0s. The rest are 1s.",
      set: [[21,1],[23,1]] },
    // 29
    { hint: "Three 1s next to each other are not allowed.",
      set: [[13,2]] },
    // 30
    { hint: "Three 1s next to each other are not allowed.",
      set: [[56,2]] },
    // 31
    { hint: "Three 0s next to each other are not allowed.",
      set: [[40,1]] },
    // 32
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 33
    { hint: "Column 1 already has 4 0s. The rest are 1s.",
      set: [[8,1]] },
    // 34
    { hint: "Row 2 already has 4 1s. The rest are 0s.",
      set: [[15,2]] },
    // 35
    { hint: "Row 5 already has 4 0s. The rest are 1s.",
      set: [[39,1]] },
    // 36
    { hint: "Three 0s next to each other are not allowed.",
      set: [[61,1]] },
    // 37
    { hint: "Column 6 already has 4 1s. The rest are 0s.",
      set: [[45,2]] },
    // 38
    { hint: "Three 0s next to each other are not allowed.",
      set: [[46,1]] },
    // 39
    { hint: "Row 6 already has 4 1s. The rest are 0s.",
      set: [[47,2]] },
    // 40
    { hint: "Column 7 already has 4 1s. The rest are 0s.",
      set: [[62,2]] },
    // 41
    { hint: "Row 8 already has 4 0s. The rest are 1s.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
