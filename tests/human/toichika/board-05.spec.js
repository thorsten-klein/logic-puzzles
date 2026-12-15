// Toichika, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjgsImciOiIwYTA5MDkwOTA5MDIwMjAyMGEwNzA3MDkwMjAyMDIwMjBhMGEwMzA5MDIwMjAwMDAwYTA4MDMwNjA2MDYwMDAwMDgwODAzMDYwNTA2MDUwMDA4MDUwNTA1MDUwNTA1MDAwYjAxMDEwMTAxMDUwNDA0MGIwYjAxMDEwMTA1MDQwNCIsInYiOiIyM2wsNTVsLDU5dSwxNGwsOXIifX0',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[18,"r"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[48,"r"]] },
    // 3
    { hint: "No simple step is left. Here is one arrow.",
      set: [[3,"d"]] },
    // 4
    { hint: "This region can only get its arrow from this pair.",
      set: [[17,"d"],[41,"u"]] },
    // 5
    { hint: "This region can only get its arrow from this pair.",
      set: [[32,"r"],[37,"l"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
