// Rectslider, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NCwiYyI6NCwicCI6W1sxLC0xLDBdLFsyLC0xLDBdLFswLC0xLDBdLFs2LDAsMF0sWzQsLTEsMF0sWzEzLDIsMF1dfX0',
  steps: [
    // 1
    { hint: "The black cell at B4 can not go to D4: a black cell there would stay alone.\nSo the black cell at B4 goes to B2.",
      set: [[5,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
