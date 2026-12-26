// Rectslider, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NSwiYyI6NSwicCI6W1syMiwtMSwwXSxbNywwLDBdLFswLC0xLDBdLFsxMSwtMSwwXSxbMTAsMCwwXSxbNiwwLDBdXSwicHJlc2V0IjoiMTIsNywwLDExLDEwLDYifX0',
  steps: [
    // 1
    { hint: "The black cell at A1 can not go to B1 or C1: it would make an L shape with two black cells that can not become a block.\nSo the black cell at A1 goes to A2.",
      set: [[2,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
