// Mirukuti, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjgsImMiOjgsImciOiIxMDAwMTAwMDAwMTIwMTAxMDIwMjEwMjAxMDEwMTEwMTEwMDAwMjAwMDAyMTAwMjEwMjAwMTAyMDEwMDEwMDAxIn19',
  steps: [
    // 1
    { hint: "The white circle at E3 can only be joined with the one at E1. No T fits any other way.",
      set: [[60,1],[68,1]] },
    // 2
    { hint: "The stem of the black circle at D2 can only go to the right. No T fits any other way.",
      set: [[10,1]] },
    // 3
    { hint: "The white circle at A1 can only be joined with the one at A4. No T fits any other way.",
      set: [[56,1],[64,1],[72,1]] },
    // 4
    { hint: "Only one T fits the white circle at A1.",
      set: [[14,1]] },
    // 5
    { hint: "The white circle at C2 can only be joined with the one at C4. No T fits any other way.",
      set: [[66,1],[74,1]] },
    // 6
    { hint: "Only one T fits the white circle at C4.",
      set: [[16,1]] },
    // 7
    { hint: "The white circle at E4 can only be joined with the one at E7. No T fits any other way.",
      set: [[84,1],[92,1],[100,1]] },
    // 8
    { hint: "The white circle at A5 can only be joined with the one at A8. No T fits any other way.",
      set: [[88,1],[96,1],[104,1]] },
    // 9
    { hint: "The stem of the black circle at C6 can only go to the left. No T fits any other way.",
      set: [[35,1],[36,1]] },
    // 10
    { hint: "The stem of the black circle at B7 can only go to the right. No T fits any other way.",
      set: [[43,1],[44,1]] },
    // 11
    { hint: "Only one T fits the black circle at B7.",
      set: [[99,1],[107,1]] },
    // 12
    { hint: "The white circle at H8 can only be joined with the one at H6. No T fits any other way.",
      set: [[103,1],[111,1]] },
    // 13
    { hint: "The stem of the black circle at F5 can only go to the left. No T fits any other way.",
      set: [[32,1]] },
    // 14
    { hint: "Only one T fits the white circle at H8.",
      set: [[48,1]] },
    // 15
    { hint: "The stem of the black circle at G6 can only go up. No T fits any other way.",
      set: [[86,1],[94,1]] },
    // 16
    { hint: "Only one T fits the black circle at G6.",
      set: [[26,1],[27,1]] },
    // 17
    { hint: "The stem of the black circle at G3 can only go up. No T fits any other way.",
      set: [[70,1]] },
    // 18
    { hint: "Only one T fits the black circle at G3.",
      set: [[12,1],[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
