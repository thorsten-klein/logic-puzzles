// Kaero, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kaero', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Flcm8iLCJkIjp7InIiOjYsImMiOjYsInAiOltbMjEsMywxXSxbMzMsLTEsMV0sWzIyLDAsMl0sWzIsMCwzXSxbOCwtMSw0XSxbMCwwLDVdLFsxMSwwLDZdXSwieCI6IjA0MDQwMjAyMDMwNTAxMDEwMTAyMDMwNTAwMDEwMTAxMDEwMTAwMDAwMTAxMDEwMTAwMDAwMTAxMDEwMTAwMDEwMTAxMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "The letter at D4 can not go to D1: all A's end in one room, so only a room every A can reach.\nSo the letter at D4 goes to A4.",
      set: [[0,18]] },
    // 2
    { hint: "The letter at D6 can not stay or go to D5, C6, B6, E6 or F6: all A's end in one room, so only a room every A can reach.\nSo the letter at D6 goes to A6.",
      set: [[1,30]] },
    // 3
    { hint: "The letter at C2 can not go to D2: the letter at C1 ends in the room at C1, and a room holds one kind of letter.\nSo the letter at C2 goes to E2.",
      set: [[4,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
