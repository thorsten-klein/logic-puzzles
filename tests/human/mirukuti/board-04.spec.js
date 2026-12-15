// Mirukuti, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjksImMiOjksImciOiIwMDAwMDAyMDAxMDAxMDEwMTAwMDAxMDAwMTEwMTAwMTIwMjAwMDIwMDAwMjEwMDAyMTIxMDEwMTAyMDAwMDAwMDEwMTAwMjAwMDAwMTAwMTAifX0',
  steps: [
    // 1
    { hint: "This circle can only be joined in one way.",
      set: [[0,1]] },
    // 2
    { hint: "This circle can only be joined in one way.",
      set: [[2,1]] },
    // 3
    { hint: "This circle can only be joined in one way.",
      set: [[3,1]] },
    // 4
    { hint: "This circle can only be joined in one way.",
      set: [[5,1]] },
    // 5
    { hint: "This circle can only be joined in one way.",
      set: [[12,1]] },
    // 6
    { hint: "This circle can only be joined in one way.",
      set: [[13,1]] },
    // 7
    { hint: "This circle can only be joined in one way.",
      set: [[15,1]] },
    // 8
    { hint: "This circle can only be joined in one way.",
      set: [[11,1]] },
    // 9
    { hint: "This circle can only be joined in one way.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
