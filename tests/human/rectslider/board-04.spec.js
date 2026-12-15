// Rectslider, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NiwiYyI6NiwicCI6W1syMiwtMSwwXSxbMjAsMCwwXSxbMzIsLTEsMF0sWzE5LC0xLDBdLFszNCwtMSwwXSxbMjcsMCwwXSxbMjMsLTEsMF0sWzM1LC0xLDBdXX19',
  steps: [
    // 1
    { hint: "(9 steps before)\nThe black cell at C6 can not go to A6: it would cross the track of the black cell at B4.\nThe black cell at C6 can not go to C5 or D6: the black cell at B6 needs a black neighbour, and only C6 is left for it.\nThe black cell at E4 can not stay or go to E3, E2, E1 or E5: the black cell at C4 needs a black neighbour, and only D4 is left for it.\nNow C4, D5 and D4 make an L shape, and C5 can not be black to make it a block.\nSo it can not.\nThe black cell at C6 can not go to A6: a black cell there would stay alone.\nThe black cell at C6 can not go to C5: it would make an L shape with two black cells that can not become a block.\nThe black cell at E4 can not go to D4: it would make an L shape with two black cells that can not become a block.\nSuppose the black cell at C6 stays. Then:\nThe black cell at E6 can not stay or go to E5: the black cell at C6 needs a black neighbour, and only D6 is left for it.\nNow D5, C6 and D6 make an L shape, and C5 can not be black to make it a block.\nSo it can not.\nSo the black cell at C6 goes to D6.",
      set: [[2,33]] },
    // 2
    { hint: "(16 steps before)\nNow D5, E6 and D6 make an L shape, and E5 can not be black to make it a block.\nSo it can not.\nThe black cell at F4 can not go to F3: a black cell there would stay alone.\nSuppose the black cell at E4 goes to E2. Then:\nThe black cell at F4 can not go to F1 or F5: the black cell at E2 needs a black neighbour, and only F2 is left for it.\nNow D5, E6 and D6 make an L shape, and E5 can not be black to make it a block.\nSo it can not.\nThe black cell at F4 can not go to F2: a black cell there would stay alone.\nSuppose the black cell at E4 goes to E1. Then:\nThe black cell at F4 can not go to F5: the black cell at E1 needs a black neighbour, and only F1 is left for it.\nNow D5, E6 and D6 make an L shape, and E5 can not be black to make it a block.\nSo it can not.\nSo the black cell at E4 goes to E5.",
      set: [[0,28]] },
    // 3
    { hint: "The black cell at E6 can not go to E5: it would cross the track of the black cell at E4.\nThe black cell at E6 can not go to D6: it would cross the track of the black cell at C6.\nThe black cell at B4 can not go to B3, B2, B1, B5, B6 or A4: the black cell at C4 needs a black neighbour, and only B4 is left for it.\nThe black cell at F4 can not go to F3, F2 or F1: a black cell there would stay alone.\nThe black cell at F6 can not go to F5: it would make an L shape with two black cells that can not become a block.\nThe black cell at F4 can not stay: a black cell there would stay alone.\nSo the black cell at F4 goes to F5.",
      set: [[6,29]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
