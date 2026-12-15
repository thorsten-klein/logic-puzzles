// Shirokuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shirokuro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hpcm9rdXJvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDEyMTIxMjAwMTAwMDExMTEwMDAyMDIwMjAwMjAyMTIwMDEyIn19',
  steps: [
    // 1
    { hint: "This circle can only be joined one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined one way.",
      set: [[3,1]] },
    // 3
    { hint: "This circle can only be joined one way.",
      set: [[9,1]] },
    // 4
    { hint: "This circle can only be joined one way.",
      set: [[6,1]] },
    // 5
    { hint: "This circle can only be joined one way.",
      set: [[11,1]] },
    // 6
    { hint: "This circle can only be joined one way.",
      set: [[7,1]] },
    // 7
    { hint: "This circle can only be joined one way.",
      set: [[8,1]] },
    // 8
    { hint: "This circle can only be joined one way.",
      set: [[10,1]] },
    // 9
    { hint: "This circle can only be joined one way.",
      set: [[16,1]] },
    // 10
    { hint: "This circle can only be joined one way.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
