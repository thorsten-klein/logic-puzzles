// Rectslider, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NiwiYyI6NiwicCI6W1syNiwwLDBdLFszMywtMSwwXSxbMywtMSwwXSxbMzAsLTEsMF0sWzI5LDIsMF0sWzI0LDAsMF0sWzMyLC0xLDBdLFs1LC0xLDBdLFs0LDAsMF1dfX0',
  steps: [
    // 1
    { hint: "(2 steps before)\nThe black cell at D1 can not go to C1, B1 or A1: a black cell there would stay alone.\nThe black cell at C6 can not go to B6: it would make an L shape with two black cells that can not become a block.\nThe black cell at D6 can not go to D5: it would make an L shape with two black cells that can not become a block.\nThe black cell at F1 can not go to F3: a black cell there would stay alone.\nSuppose the black cell at F5 goes to F3. Then:\nThe black cell at F1 can not go to F4: it would cross the track of the black cell at F5.\nThe black cell at F1 can not stay: the black cell at F3 needs a black neighbour, and only F2 is left for it.\nThe black cell at D1 can not go to D2, D3, D4 or D5: the black cell at E1 needs a black neighbour, and only D1 is left for it.\nThe black cell at D6 can not go to D4 or D3: a black cell there would stay alone.\nThe black cell at D6 can not stay or go to D2: it would make an L shape with two black cells that can not become a block.\nNow the black cell at D6 has no way left.\nSo it can not.\nSo the black cell at F5 goes to D5.",
      set: [[4,27]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
