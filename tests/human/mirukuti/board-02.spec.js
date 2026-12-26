// Mirukuti, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjYsImMiOjYsImciOiIxMDAxMDEwMDIyMjAxMTAwMTExMDAyMDAwMjAyMDExMDEwMTAifX0',
  steps: [
    // 1
    { hint: "The white circle at B3 can only be joined with the one at E3. No T fits any other way.",
      set: [[11,1],[12,1],[13,1]] },
    // 2
    { hint: "The white circle at A3 can only be joined with the one at A1. No T fits any other way.",
      set: [[30,1],[36,1]] },
    // 3
    { hint: "Only one T fits the white circle at A1.",
      set: [[5,1],[6,1]] },
    // 4
    { hint: "The white circle at D1 can only be joined with the one at F1. No T fits any other way.",
      set: [[3,1],[4,1]] },
    // 5
    { hint: "Only one T fits the white circle at D1.",
      set: [[34,1]] },
    // 6
    { hint: "The stem of the black circle at D2 can only go down. No T fits any other way.",
      set: [[39,1]] },
    // 7
    { hint: "The white circle at F3 can only be joined with the one at F5. No T fits any other way.",
      set: [[47,1],[53,1]] },
    // 8
    { hint: "Only one T fits the white circle at F3.",
      set: [[18,1],[19,1]] },
    // 9
    { hint: "The white circle at E6 can only be joined with the one at C6. No T fits any other way.",
      set: [[27,1],[28,1]] },
    // 10
    { hint: "Only one T fits the white circle at E6.",
      set: [[57,1]] },
    // 11
    { hint: "The stem of the black circle at B5 can only go to the left. No T fits any other way.",
      set: [[20,1]] },
    // 12
    { hint: "Only one T fits the black circle at B5.",
      set: [[48,1],[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
