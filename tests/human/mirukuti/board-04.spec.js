// Mirukuti, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjksImMiOjksImciOiIwMDEwMDEwMDEwMDAyMTAxMjAwMDEwMDIyMDAxMDAxMDEwMDEwMjIwMTAxMDExMDAwMDAxMjAwMDAxMDAwMDEwMDEwMTIwMjAwMDAyMDAxMDAifX0',
  steps: [
    // 1
    { hint: "The white circle at C3 can only be joined with the one at C1. No T fits any other way.",
      set: [[74,1],[83,1]] },
    // 2
    { hint: "The stem of the black circle at D2 can only go to the left. No T fits any other way.",
      set: [[10,1]] },
    // 3
    { hint: "The white circle at F1 can only be joined with the one at I1. No T fits any other way.",
      set: [[5,1],[6,1],[7,1]] },
    // 4
    { hint: "Only one T fits the white circle at F1.",
      set: [[79,1]] },
    // 5
    { hint: "The white circle at I4 can only be joined with the one at F4. No T fits any other way.",
      set: [[29,1],[30,1],[31,1]] },
    // 6
    { hint: "The white circle at G2 can only be joined with the one at E2. No T fits any other way.",
      set: [[12,1],[13,1]] },
    // 7
    { hint: "The stem of the black circle at F3 can only go up. No T fits any other way.",
      set: [[86,1]] },
    // 8
    { hint: "The white circle at E5 can only be joined with the one at G5. No T fits any other way.",
      set: [[36,1],[37,1]] },
    // 9
    { hint: "The white circle at I5 can only be joined with the one at I7. No T fits any other way.",
      set: [[116,1],[125,1]] },
    // 10
    { hint: "Only one T fits the white circle at I5.",
      set: [[47,1]] },
    // 11
    { hint: "Only one T fits the white circle at I4.",
      set: [[96,1]] },
    // 12
    { hint: "Only one T fits the white circle at G5.",
      set: [[113,1],[122,1],[131,1]] },
    // 13
    { hint: "The white circle at G6 can only be joined with the one at G9. No T fits any other way.",
      set: [[123,1],[132,1],[141,1]] },
    // 14
    { hint: "Only one T fits the white circle at G6.",
      set: [[62,1]] },
    // 15
    { hint: "The white circle at A6 can only be joined with the one at A4. No T fits any other way.",
      set: [[99,1],[108,1]] },
    // 16
    { hint: "The stem of the black circle at B5 can only go to the left. No T fits any other way.",
      set: [[32,1]] },
    // 17
    { hint: "The white circle at D4 can only be joined with the one at D7. No T fits any other way.",
      set: [[102,1],[111,1],[120,1]] },
    // 18
    { hint: "Only one T fits the white circle at D4.",
      set: [[34,1]] },
    // 19
    { hint: "The stem of the black circle at D9 can only go up. No T fits any other way.",
      set: [[138,1]] },
    // 20
    { hint: "Only one T fits the black circle at D9.",
      set: [[58,1],[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
