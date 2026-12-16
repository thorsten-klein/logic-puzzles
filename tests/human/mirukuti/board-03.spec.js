// Mirukuti, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAxMDEwMTAwMTAwMjAwMDAwMjIwMDAwMDEwMDAwMTAxMDAwMTIwMTAwMDAxMDEwMDAyMjAyMDEwMDAxMDAxIn19',
  steps: [
    // 1
    { hint: "This circle can only be joined in one way.",
      set: [[5,1]] },
    // 2
    { hint: "This circle can only be joined in one way.",
      set: [[6,1]] },
    // 3
    { hint: "This circle can only be joined in one way.",
      set: [[1,1]] },
    // 4
    { hint: "This circle can only be joined in one way.",
      set: [[13,1]] },
    // 5
    { hint: "This circle can only be joined in one way.",
      set: [[19,1]] },
    // 6
    { hint: "This circle can only be joined in one way.",
      set: [[21,1]] },
    // 7
    { hint: "This circle can only be joined in one way.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
