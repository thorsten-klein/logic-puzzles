// Shirokuro, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shirokuro', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hpcm9rdXJvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMTIwMTAwMjAxMTAyMTAwMjAyMjIxMjEyMDEwMTIwMTEwMTAyMDIxMDIwMDAxMDAxMTIxMTIxMDIyMDAyMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "This circle can only be joined one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined one way.",
      set: [[6,1]] },
    // 3
    { hint: "This circle can only be joined one way.",
      set: [[10,1]] },
    // 4
    { hint: "This circle can only be joined one way.",
      set: [[11,1]] },
    // 5
    { hint: "This circle can only be joined one way.",
      set: [[7,1]] },
    // 6
    { hint: "This circle can only be joined one way.",
      set: [[3,1]] },
    // 7
    { hint: "This circle can only be joined one way.",
      set: [[12,1]] },
    // 8
    { hint: "This circle can only be joined one way.",
      set: [[19,1]] },
    // 9
    { hint: "This circle can only be joined one way.",
      set: [[17,1]] },
    // 10
    { hint: "This circle can only be joined one way.",
      set: [[22,1]] },
    // 11
    { hint: "This circle can only be joined one way.",
      set: [[13,1]] },
    // 12
    { hint: "This circle can only be joined one way.",
      set: [[21,1]] },
    // 13
    { hint: "This circle can only be joined one way.",
      set: [[32,1]] },
    // 14
    { hint: "This circle can only be joined one way.",
      set: [[25,1]] },
    // 15
    { hint: "This circle can only be joined one way.",
      set: [[29,1]] },
    // 16
    { hint: "This circle can only be joined one way.",
      set: [[28,1]] },
    // 17
    { hint: "This circle can only be joined one way.",
      set: [[35,1]] },
    // 18
    { hint: "This circle can only be joined one way.",
      set: [[38,1]] },
    // 19
    { hint: "This circle can only be joined one way.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
