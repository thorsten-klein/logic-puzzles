// Rectslider, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NiwiYyI6NiwicCI6W1sxOSwtMSwwXSxbMjEsMCwwXSxbMjQsMCwwXSxbMCwxLDBdLFsyNSwtMSwwXSxbMjIsLTEsMF0sWzI2LDMsMF0sWzIzLDEsMF0sWzExLC0xLDBdXSwicHJlc2V0IjoiMTksMjEsMjQsMCwyNSwyMiw4LDIzLDExIn19',
  steps: [
    // 1
    { hint: "The black cell at B4 can not stay or go to A4: it would make an L shape with two black cells that can not become a block.\nSo the black cell at B4 goes to B2.",
      set: [[0,7]] },
    // 2
    { hint: "The black cell at A1 can not go to B1: it would make an L shape with two black cells that can not become a block.\nSo the black cell at A1 goes to A2.",
      set: [[3,6]] },
    // 3
    { hint: "The black cell at F4 can not go to F5: a black cell there would stay alone.\nSo the black cell at F4 goes to F3.",
      set: [[7,17]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
