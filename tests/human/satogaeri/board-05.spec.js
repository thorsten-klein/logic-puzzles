// Satogaeri, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo4LCJjIjo4LCJwIjpbWzM5LC0xLDBdLFsyMSwtMSwwXSxbMjIsMCwwXSxbNDcsMiwwXSxbNDgsLTEsMF0sWzQwLDEsMF0sWzEzLDAsMF0sWzU2LDAsMF0sWzE5LDAsMF0sWzQsMiwwXSxbMzEsLTEsMF0sWzQ2LDAsMF0sWzUxLDMsMF1dLCJ4IjoiMDkwOTA5MDkwNjA2MDIwMjA5MDkwOTA5MDgwNjAyMDIwNTA5MDkwODA4MDEwMjAyMDUwNDA5MGMwYzBhMDIwMjA1MDQwNDBjMGMwYjBiMDAwNzA0MDQwYzBjMGIwYjBiMDcwNzA0MGIwYjBiMDMwMzA3MDcwNzBiMGIwYjAzMDMifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,63]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[4,50]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[5,32]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[9,2]] },
    // 5
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[10,29]] },
    // 6
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[12,27]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
