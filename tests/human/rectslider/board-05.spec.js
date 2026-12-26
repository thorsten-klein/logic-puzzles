// Rectslider, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NywiYyI6NywicCI6W1s0NSwyLDBdLFs0OCwtMSwwXSxbMiwwLDBdLFsxNywxLDBdLFs2LDIsMF0sWzM0LC0xLDBdLFszLC0xLDBdLFs3LDIsMF0sWzMwLDMsMF0sWzI1LC0xLDBdLFsyMCwtMSwwXSxbMTksMSwwXV0sInByZXNldCI6IjQ1LDQ4LDIsMTAsNiwzNCwzLDcsMzAsMTEsMjAsMTkifX0',
  steps: [
    // 1
    { hint: "The black cell at G1 goes to E1. It moves exactly 2 cells, and the edge and the other black cells block every other way.",
      set: [[4,4]] },
    // 2
    { hint: "The black cell at A2 can not go to A4: a black cell there would stay alone.\nSo the black cell at A2 goes to C2.",
      set: [[7,9]] },
    // 3
    { hint: "The black cell at C5 can not go to C2: it would cross the track of the black cell at A2.\nSo the black cell at C5 goes to F5.",
      set: [[8,33]] },
    // 4
    { hint: "The black cell at D7 can not go to B7: a black cell there would stay alone.\nSo the black cell at D7 goes to F7.",
      set: [[0,47]] },
    // 5
    { hint: "The black cell at F3 can not go to F2: it would make an L shape with two black cells that can not become a block.\nSo the black cell at F3 goes to F4.",
      set: [[11,26]] },
    // 6
    { hint: "The black cell at G3 can not stay or go to G2: a black cell there would stay alone.\nSo the black cell at G3 goes to G4.",
      set: [[10,27]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
