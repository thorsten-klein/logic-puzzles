// Rectslider, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NiwiYyI6NiwicCI6W1szMywwLDBdLFszNCwtMSwwXSxbNywwLDBdLFszLDIsMF0sWzI4LDAsMF0sWzI3LC0xLDBdLFsyLC0xLDBdLFsxNCwtMSwwXV19fQ',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,15]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
