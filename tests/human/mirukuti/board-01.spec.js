// Mirukuti, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjUsImMiOjUsImciOiIxMDEwMTAwMDIwMDAyMDExMjAyMDEwMTAxIn19',
  steps: [
    // 1
    { hint: "The white circle at A4 can only be joined with the one at A1. No T fits any other way.",
      set: [[20,1],[25,1],[30,1]] },
    // 2
    { hint: "The white circle at C1 can only be joined with the one at E1. No T fits any other way.",
      set: [[2,1],[3,1]] },
    // 3
    { hint: "Only one T fits the white circle at C1.",
      set: [[23,1]] },
    // 4
    { hint: "Only one T fits the white circle at A1.",
      set: [[8,1],[9,1]] },
    // 5
    { hint: "The white circle at E3 can only be joined with the one at E5. No T fits any other way.",
      set: [[34,1],[39,1]] },
    // 6
    { hint: "Only one T fits the white circle at E3.",
      set: [[15,1]] },
    // 7
    { hint: "The stem of the black circle at B4 can only go down. No T fits any other way.",
      set: [[36,1]] },
    // 8
    { hint: "Only one T fits the black circle at B4.",
      set: [[16,1],[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
