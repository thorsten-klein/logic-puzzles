// Rectslider, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NiwiYyI6NiwicCI6W1syOCwtMSwwXSxbMTcsMCwwXSxbMjUsLTEsMF0sWzM1LC0xLDBdLFsyNCwtMSwwXSxbMjMsLTEsMF0sWzEwLDAsMF0sWzM0LDAsMF0sWzE1LC0xLDBdXSwicHJlc2V0IjoiMjYsMTcsMjUsMzUsMjQsMjMsMTAsMzQsMTUifX0',
  steps: [
    // 1
    { hint: "The black cell at D3 can not stay or go to D4, C3, B3 or A3: the black cell at E2 needs a black neighbour, and only D2 is left for it.\nSo the black cell at D3 goes to D2.",
      set: [[8,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
