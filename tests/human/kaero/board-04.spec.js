// Kaero, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kaero', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Flcm8iLCJkIjp7InIiOjYsImMiOjYsInAiOltbMzUsMSwxXSxbMjIsLTEsMV0sWzMyLC0xLDFdLFsxNywxLDJdLFsxNCwtMSwzXSxbMjEsMCw0XSxbMTgsLTEsNV0sWzI1LDIsNl0sWzI2LC0xLDZdLFsxMCwyLDZdXSwieCI6IjA0MDUwMTAxMDEwMTA1MDUwNTAxMDEwMTA1MDUwMTAxMDMwMTA1MDUwMjAzMDMwMDA1MDUwNTAzMDMwMDA1MDUwNTAzMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The letter at B5 goes to B3. It moves exactly 2 cells, and the edge and the other letters block every other way.",
      set: [[7,13]] },
    // 2
    { hint: "The letter at E2 goes to C2. It moves exactly 2 cells, and the edge and the other letters block every other way.",
      set: [[9,8]] },
    // 3
    { hint: "The letter at C6 can not stay or go to B6, A6 or D6: all A's end in one room, so only a room every A can reach.\nSo the letter at C6 goes to E6.",
      set: [[2,34]] },
    // 4
    { hint: "The letter at F6 can not go to E6: it would cross the track of the letter at C6.\nSo the letter at F6 goes to F5.",
      set: [[0,29]] },
    // 5
    { hint: "The letter at E4 can not stay or go to E3 or E5: all A's end in one room, so only a room every A can reach.\nSo the letter at E4 goes to F4.",
      set: [[1,23]] },
    // 6
    { hint: "The letter at C3 can not stay or go to D3 or E3: only C's can reach the room at C4, so they all end there.\nSo the letter at C3 goes to C4.",
      set: [[4,20]] },
    // 7
    { hint: "The letter at F3 can not go to E3: only B's can reach the room at C1, so they all end there.\nSo the letter at F3 goes to F2.",
      set: [[3,11]] },
    // 8
    { hint: "The letter at A4 can not stay or go to A3, A2, A5 or A6: only E's can reach the room at A1, so they all end there.\nSo the letter at A4 goes to A1.",
      set: [[6,0]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
