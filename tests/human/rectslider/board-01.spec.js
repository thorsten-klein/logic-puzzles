// Rectslider, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NCwiYyI6NCwicCI6W1sxNCwtMSwwXSxbMSwtMSwwXSxbMiwtMSwwXSxbNiwtMSwwXSxbMTEsLTEsMF0sWzE1LC0xLDBdLFs5LDAsMF0sWzEzLC0xLDBdXX19',
  steps: [
    // 1
    { hint: "(14 steps before)\nSuppose the black cell at C1 goes to D1. Then:\nThe black cell at D3 can not go to D1: it would cross the track of the black cell at C1.\nThe black cell at C2 can not stay or go to C3 or D2: the black cell at B1 needs a black neighbour, and only B2 is left for it.\nThe black cell at D3 can not stay: the black cell at D1 needs a black neighbour, and only D2 is left for it.\nNow B3, C4 and B4 make an L shape, and C3 can not be black to make it a block.\nSo it can not.\nThe black cell at C2 can not stay or go to B2: it would make an L shape with two black cells that can not become a block.\nThe black cell at D3 can not go to D2: a black cell there would stay alone.\nSuppose the black cell at C2 goes to D2. Then:\nThe black cell at D3 can not go to D1: it would cross the track of the black cell at C2.\nNow B3, C4 and B4 make an L shape, and C3 can not be black to make it a block.\nSo it can not.\nSo the black cell at C2 goes to C3.",
      set: [[3,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
