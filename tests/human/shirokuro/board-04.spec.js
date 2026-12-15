// Shirokuro, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shirokuro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2hpcm9rdXJvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDEwMDIwMjAwMDEwMjAxMTAyMDIxMDAwMjEwMDAxMDAwMjAxMTAwMjAxMjAyMDAwMjAxMDIwMTEwMDIxMjAwMDEwMDIxMTExMjAwMDAyMjIwIn19',
  steps: [
    // 1
    { hint: "This circle can only be joined one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined one way.",
      set: [[1,1]] },
    // 3
    { hint: "This circle can only be joined one way.",
      set: [[4,1]] },
    // 4
    { hint: "This circle can only be joined one way.",
      set: [[3,1]] },
    // 5
    { hint: "This circle can only be joined one way.",
      set: [[7,1]] },
    // 6
    { hint: "This circle can only be joined one way.",
      set: [[10,1]] },
    // 7
    { hint: "This circle can only be joined one way.",
      set: [[24,1]] },
    // 8
    { hint: "This circle can only be joined one way.",
      set: [[12,1]] },
    // 9
    { hint: "This circle can only be joined one way.",
      set: [[13,1]] },
    // 10
    { hint: "This circle can only be joined one way.",
      set: [[19,1]] },
    // 11
    { hint: "This circle can only be joined one way.",
      set: [[16,1]] },
    // 12
    { hint: "This circle can only be joined one way.",
      set: [[18,1]] },
    // 13
    { hint: "This circle can only be joined one way.",
      set: [[20,1]] },
    // 14
    { hint: "This circle can only be joined one way.",
      set: [[32,1]] },
    // 15
    { hint: "This circle can only be joined one way.",
      set: [[23,1]] },
    // 16
    { hint: "This circle can only be joined one way.",
      set: [[26,1]] },
    // 17
    { hint: "This circle can only be joined one way.",
      set: [[31,1]] },
    // 18
    { hint: "This circle can only be joined one way.",
      set: [[28,1]] },
    // 19
    { hint: "This circle can only be joined one way.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
