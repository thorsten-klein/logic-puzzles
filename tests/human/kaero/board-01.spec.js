// Kaero, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kaero', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2Flcm8iLCJkIjp7InIiOjQsImMiOjQsInAiOltbNSwyLDFdLFsxNCwxLDJdLFsxMCwxLDJdLFs2LDEsM11dLCJ4IjoiMDIwMjAyMDIwMjAyMDIwMTAyMDAwMTAxMDIwMDAxMDEifX0',
  steps: [
    // 1
    { hint: "The letter at B2 goes to B4. It moves exactly 2 cells, and the edge and the other letters block every other way.",
      set: [[0,13]] },
    // 2
    { hint: "The letter at C4 can not go to B4: it would cross the track of the letter at B2.\nSo the letter at C4 goes to D4.",
      set: [[1,15]] },
    // 3
    { hint: "The letter at C3 can not go to B3: it would cross the track of the letter at B2.\nSo the letter at C3 goes to D3.",
      set: [[2,11]] },
    // 4
    { hint: "The letter at C2 can not go to D2: the letter at C4 ends in the room at D2, and a room holds one kind of letter.\nSo the letter at C2 goes to C1.",
      set: [[3,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
