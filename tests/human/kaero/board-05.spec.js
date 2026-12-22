// Kaero, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kaero', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2Flcm8iLCJkIjp7InIiOjcsImMiOjcsInAiOltbNDUsLTEsMV0sWzI2LDMsMl0sWzM5LDMsMl0sWzM3LC0xLDNdLFszOCwyLDRdLFs0NiwtMSw1XSxbNDcsMSw2XSxbMjcsMiw3XSxbNDAsLTEsN10sWzMzLC0xLDddLFsyOCwwLDhdLFszNSwxLDhdXSwieCI6IjAzMDMwMzAxMDEwMTAxMDcwMzAzMDEwMTAxMDEwNzAzMDMwMTAxMDEwMTA3MDMwMzAzMDMwMTAxMDcwMzAzMDMwMzA2MDYwNzAzMDMwMzAzMDYwNjA3MDcwMjAwMDQwNTA1In19',
  steps: [
    // 1
    { hint: "The letter at E6 goes to E3. It moves exactly 3 cells, and the edge and the other letters block every other way.",
      set: [[2,18]] },
    // 2
    { hint: "The letter at D6 goes to D4. It moves exactly 2 cells, and the edge and the other letters block every other way.",
      set: [[4,24]] },
    // 3
    { hint: "The letter at F7 goes to G7. It moves exactly 1 cell, and the edge and the other letters block every other way.",
      set: [[6,48]] },
    // 4
    { hint: "The letter at F4 can not go to C4: it would cross the track of the letter at E6.\nSo the letter at F4 goes to F1.",
      set: [[1,5]] },
    // 5
    { hint: "The letter at G4 can not go to G2: all G's end in one room, so only a room every G can reach.\nSo the letter at G4 goes to G6.",
      set: [[7,41]] },
    // 6
    { hint: "The letter at A6 can not go to B6: all H's end in one room, so only a room every H can reach.\nSo the letter at A6 goes to A7.",
      set: [[11,42]] },
    // 7
    { hint: "The letter at C6 can not stay or go to C5, C4, C3, C2, C1 or B6: only C's can reach the room at C7, so they all end there.\nSo the letter at C6 goes to C7.",
      set: [[3,44]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
