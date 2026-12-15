// Mirukuti, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDAwMDIxMjAyMDAwMDAwMDIxMDAwMDAxMDEwMTAxMDAifX0',
  steps: [
    // 1
    { hint: "This circle can only be joined in one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined in one way.",
      set: [[2,1]] },
    // 3
    { hint: "This circle can only be joined in one way.",
      set: [[4,1]] },
    // 4
    { hint: "This circle can only be joined in one way.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
