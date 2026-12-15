// Mirukuti, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAwMDAyMDEwMDEwMTEwMDEwMjAxMTAwMDIyMDIwMDAxMDAwMDAwMDEwMDEwMDAxMDEwMDAwMDEwMTIwMDAyMDAwMDAwMjAxMDAyMDAwMDAwMDAxMjEwMDAwMTAxMDAxMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This circle can only be joined in one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined in one way.",
      set: [[1,1]] },
    // 3
    { hint: "This circle can only be joined in one way.",
      set: [[7,1]] },
    // 4
    { hint: "This circle can only be joined in one way.",
      set: [[10,1]] },
    // 5
    { hint: "This circle can only be joined in one way.",
      set: [[16,1]] },
    // 6
    { hint: "This circle can only be joined in one way.",
      set: [[21,1]] },
    // 7
    { hint: "This circle can only be joined in one way.",
      set: [[34,1]] },
    // 8
    { hint: "This circle can only be joined in one way.",
      set: [[17,1]] },
    // 9
    { hint: "This circle can only be joined in one way.",
      set: [[24,1]] },
    // 10
    { hint: "This circle can only be joined in one way.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
