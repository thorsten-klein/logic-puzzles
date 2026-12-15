// Binairo, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6NiwiZyI6IjAwMjAwMDEwMDEwMTAwMDEwMDAwMDAwMDAwMDAwMTAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 2 already has 3 1s. The rest are 0s.",
      set: [[7,2],[8,2],[10,2]] },
    // 2
    { hint: "Three 0s next to each other are not allowed.",
      set: [[14,1]] },
    // 3
    { hint: "Three 1s next to each other are not allowed.",
      set: [[13,2]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[1,1]] },
    // 5
    { hint: "Three 0s next to each other are not allowed.",
      set: [[19,1]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[16,2]] },
    // 7
    { hint: "Three 1s next to each other are not allowed.",
      set: [[3,2]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[4,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[21,2]] },
    // 10
    { hint: "Three 0s next to each other are not allowed.",
      set: [[22,1]] },
    // 11
    { hint: "Suppose C6 is a 0.\nThen C4 and C5 are 1s, since column 3 already has 3 0s. The rest are 1s.\nNow a rule is broken at C3, C4 and C5: Three 1s next to each other are not allowed.\nThat is not possible, so C6 must be a 1.",
      set: [[32,1]] },
    // 12
    { hint: "Suppose F6 is a 1.\nThen F1, F3 and F4 are 0s, since column 6 already has 3 1s. The rest are 0s.\nThen A1 is a 1, since row 1 already has 3 0s. The rest are 1s.\nThen A3 is a 0, since three 1s next to each other are not allowed.\nNow a rule is broken at A3, B3, C3, D3, E3 and F3: Row 3 already has 3 1s. The rest are 0s.\nThat is not possible, so F6 must be a 0.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose B5 is a 0.\nThen B6 is a 1, since column 2 already has 3 0s. The rest are 1s.\nThen A6 and D6 are 0s, since three 1s next to each other are not allowed.\nThen E6 is a 1, since three 0s next to each other are not allowed.\nThen D5 is a 1, since column 4 already has 3 0s. The rest are 1s.\nThen E5 is a 0, since three 1s next to each other are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a 1.",
      set: [[25,1]] },
    // 14
    { hint: "Column 2 already has 3 1s. The rest are 0s.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose A6 is a 0.\nThen D6 and E6 are 1s, since row 6 already has 3 0s. The rest are 1s.\nNow a rule is broken at C6, D6 and E6: Three 1s next to each other are not allowed.\nThat is not possible, so A6 must be a 1.",
      set: [[30,1]] },
    // 16
    { hint: "Suppose A1 is a 1.\nThen F1 is a 0, since row 1 already has 3 1s. The rest are 0s.\nThen A3, A4 and A5 are 0s, since column 1 already has 3 1s. The rest are 0s.\nNow a rule is broken at A3, A4 and A5: Three 1s next to each other are not allowed.\nThat is not possible, so A1 must be a 0.",
      set: [[0,2]] },
    // 17
    { hint: "Row 1 already has 3 0s. The rest are 1s.",
      set: [[5,1]] },
    // 18
    { hint: "Column 6 already has 3 1s. The rest are 0s.",
      set: [[17,2],[23,2]] },
    // 19
    { hint: "Row 3 already has 3 0s. The rest are 1s.",
      set: [[12,1]] },
    // 20
    { hint: "Column 1 already has 3 1s. The rest are 0s.",
      set: [[18,2],[24,2]] },
    // 21
    { hint: "Row 4 already has 3 0s. The rest are 1s.",
      set: [[20,1]] },
    // 22
    { hint: "Column 3 already has 3 1s. The rest are 0s.",
      set: [[26,2]] },
    // 23
    { hint: "Suppose D5 is a 0.\nThen D6 is a 1, since column 4 already has 3 0s. The rest are 1s.\nThen E5 is a 1, since row 5 already has 3 0s. The rest are 1s.\nThen E6 is a 0, since column 5 already has 3 1s. The rest are 0s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a 1.",
      set: [[27,1]] },
    // 24
    { hint: "Column 4 already has 3 1s. The rest are 0s.",
      set: [[33,2]] },
    // 25
    { hint: "Row 5 already has 3 1s. The rest are 0s.",
      set: [[28,2]] },
    // 26
    { hint: "Column 5 already has 3 0s. The rest are 1s.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
