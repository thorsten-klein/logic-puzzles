// Kaero, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kaero', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2Flcm8iLCJkIjp7InIiOjUsImMiOjUsInAiOltbMTYsLTEsMV0sWzIsLTEsMV0sWzgsLTEsMV0sWzI0LDAsMl0sWzEzLC0xLDJdLFsxMCwwLDNdLFsyMywxLDNdLFsxOCwxLDNdLFs0LDEsNF1dLCJ4IjoiMDIwMzAzMDMwMzAyMDAwMDAwMDEwMjAyMDIwMDAxMDIwMjAyMDIwMTAyMDIwMjAyMDEifX0',
  steps: [
    // 1
    { hint: "The letter at D5 goes to C5. It moves exactly 1 cell, and the edge and the other letters block every other way.",
      set: [[6,22]] },
    // 2
    { hint: "The letter at D3 can not stay or go to C3 or B3: all B's end in one room, so only a room every B can reach.\nSo the letter at D3 goes to E3.",
      set: [[4,14]] },
    // 3
    { hint: "The letter at D4 can not go to E4: all C's end in one room, so only a room every C can reach.\nSo the letter at D4 goes to C4.",
      set: [[7,17]] },
    // 4
    { hint: "The letter at B4 can not stay or go to B3, B1, B5 or A4: only A's can reach the room at B2, so they all end there.\nSo the letter at B4 goes to B2.",
      set: [[0,6]] },
    // 5
    { hint: "The letter at C1 can not stay or go to C3, B1, A1 or D1: all A's end in one room, so only a room every A can reach.\nSo the letter at C1 goes to C2.",
      set: [[1,7]] },
    // 6
    { hint: "The letter at E1 can not go to E2: the letter at E5 ends in the room at E2, and a room holds one kind of letter.\nSo the letter at E1 goes to D1.",
      set: [[8,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
