// Rectslider, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NywiYyI6NywicCI6W1syMCwtMSwwXSxbNDAsMCwwXSxbMjUsLTEsMF0sWzQ4LC0xLDBdLFs3LDAsMF0sWzQxLC0xLDBdLFs4LC0xLDBdLFsxOCwwLDBdLFs0NywtMSwwXSxbOSwwLDBdLFs0NiwwLDBdLFsxMiwxLDBdXX19',
  steps: [
    // 1
    { hint: "(28 steps before)\nThe black cell at E4 can not stay or go to F4: it would make an L shape with two black cells that can not become a block.\nThe black cell at F2 can not go to G2: a black cell there would stay alone.\nNow E2, F3 and E3 make an L shape, and F2 can not be black to make it a block.\nSo it can not.\nSuppose the black cell at F2 goes to E2. Then:\nThe black cell at E4 can not stay or go to E6 or F4: the black cell at G3 needs a black neighbour, and only G4 is left for it.\nNow F6, E7 and F7 make an L shape, and E6 can not be black to make it a block.\nSo it can not.\nSuppose the black cell at F2 goes to G2. Then:\nThe black cell at E4 can not go to E6, F4 or G4: the black cell at E3 needs a black neighbour, and only E4 is left for it.\nNow F6, E7 and F7 make an L shape, and E6 can not be black to make it a block.\nSo it can not.\nSo the black cell at F2 goes to F3.",
      set: [[11,19]] },
    // 2
    { hint: "The black cell at G3 can not go to F3: it would cross the track of the black cell at F2.\nThe black cell at B2 can not go to B1, B3, B4, B5, B6 or B7: the black cell at A2 needs a black neighbour, and only B2 is left for it.\nThe black cell at G3 can not go to G2 or G1: a black cell there would stay alone.\nThe black cell at E4 can not go to E5, D4, C4, B4 or A4: a black cell there would stay alone.\nThe black cell at E4 can not stay or go to F4: it would make an L shape with two black cells that can not become a block.\nSuppose the black cell at E4 goes to G4. Then:\nThe black cell at G3 can not go to G4 or G5: it would cross the track of the black cell at E4.\nThe black cell at G6 can not go to G4: it would cross the track of the black cell at E4.\nNow F3, G4 and G3 make an L shape, and F4 can not be black to make it a block.\nSo it can not.\nSo the black cell at E4 goes to E6.",
      set: [[2,39]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
