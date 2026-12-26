// Binairo, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6NiwiZyI6IjEwMTAxMDAyMDAwMjAwMjAwMDAwMTAwMDIwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 1 already has 3 1s. The rest are 0s.",
      set: [[1,2],[3,2],[5,2]] },
    // 2
    { hint: "Three 0s next to each other are not allowed.",
      set: [[13,1]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[17,1]] },
    // 4
    { hint: "Suppose A2 is a 0.\nThen C2, D2 and E2 are 1s, since row 2 already has 3 0s. The rest are 1s.\nNow a rule is broken at C2, D2 and E2: Three 1s next to each other are not allowed. So A2 is a 1.",
      set: [[6,1]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[12,2]] },
    // 6
    { hint: "Three 0s next to each other are not allowed.",
      set: [[18,1]] },
    // 7
    { hint: "Column 1 already has 3 1s. The rest are 0s.",
      set: [[30,2]] },
    // 8
    { hint: "Three 1s next to each other are not allowed.",
      set: [[19,2]] },
    // 9
    { hint: "Column 2 already has 3 0s. The rest are 1s.",
      set: [[25,1],[31,1]] },
    // 10
    { hint: "Suppose C2 is a 1.\nThen C5 and C6 are 0s, since column 3 already has 3 1s. The rest are 0s.\nNow column 3 is the same as another column. So C2 is a 0.",
      set: [[8,2]] },
    // 11
    { hint: "Row 2 already has 3 0s. The rest are 1s.",
      set: [[9,1],[10,1]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[16,2]] },
    // 13
    { hint: "Row 3 already has 3 0s. The rest are 1s.",
      set: [[15,1]] },
    // 14
    { hint: "Three 1s next to each other are not allowed.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose E4 is a 1.\nThen F4 is a 0, since row 4 already has 3 1s. The rest are 0s.\nNow row 4 is the same as another row. So E4 is a 0.",
      set: [[22,2]] },
    // 16
    { hint: "Row 4 already has 3 0s. The rest are 1s.",
      set: [[23,1]] },
    // 17
    { hint: "Three 0s next to each other are not allowed.",
      set: [[28,1]] },
    // 18
    { hint: "Column 5 already has 3 1s. The rest are 0s.",
      set: [[34,2]] },
    // 19
    { hint: "Three 1s next to each other are not allowed.",
      set: [[29,2]] },
    // 20
    { hint: "Column 6 already has 3 0s. The rest are 1s.",
      set: [[35,1]] },
    // 21
    { hint: "Suppose C6 is a 0.\nThen D6 is a 1, since row 6 already has 3 0s. The rest are 1s.\nNow row 6 is the same as another row. So C6 is a 1.",
      set: [[32,1]] },
    // 22
    { hint: "Column 3 already has 3 1s. The rest are 0s.",
      set: [[26,2]] },
    // 23
    { hint: "Row 5 already has 3 0s. The rest are 1s.",
      set: [[27,1]] },
    // 24
    { hint: "Column 4 already has 3 1s. The rest are 0s.",
      set: [[33,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
