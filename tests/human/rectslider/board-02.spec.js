// Rectslider, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NSwiYyI6NSwicCI6W1sxOCwzLDBdLFsxNywtMSwwXSxbMjIsLTEsMF0sWzEwLC0xLDBdLFsxMiwtMSwwXSxbMTUsLTEsMF0sWzE2LC0xLDBdXX19',
  steps: [
    // 1
    { hint: "The black cell at D4 goes to D1. It moves exactly 3 cells, and the edge and the other black cells block every other way.",
      set: [[0,3]] },
    // 2
    { hint: "The black cell at C3 can not go to D3 or E3: it would cross the track of the black cell at D4.\nThe black cell at C3 can not stay or go to C2 or B3: the black cell at D1 needs a black neighbour, and only C1 is left for it.\nSo the black cell at C3 goes to C1.",
      set: [[4,2]] },
    // 3
    { hint: "(6 steps before)\nSuppose the black cell at C5 goes to A5. Then:\nThe black cell at A4 can not go to A5: it would cross the track of the black cell at C5.\nThe black cell at B4 can not go to B5: it would cross the track of the black cell at C5.\nThe black cell at B4 can not go to B3, B2 or B1: the black cell at C4 needs a black neighbour, and only B4 is left for it.\nNow A4, A5 and B4 make an L shape, and B5 can not be black to make it a block.\nSo it can not.\nThe black cell at B4 can not stay or go to B5: it would make an L shape with two black cells that can not become a block.\nThe black cell at A3 can not go to B3: every way of the black cell at B4 uses B3.\nThe black cell at A4 can not go to A5: a black cell there would stay alone.\nThe black cell at A3 can not go to A2 or A1: the black cell at A4 needs a black neighbour, and only A3 is left for it.\nThe black cell at B4 can not go to B2: a black cell there would stay alone.\nThe black cell at B4 can not go to B3: it would make an L shape with two black cells that can not become a block.\nSo the black cell at B4 goes to B1.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
