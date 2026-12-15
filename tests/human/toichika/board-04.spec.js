// Toichika, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjcsImciOiIwOTAyMDIwMjAxMDEwNjA5MDkwMjA0MDQwNDA2MDkwNzA3MDQwNDA0MDYwMzA3MDcwNDA0MDQwNjAzMDcwNzAwMDQwNDA0MDUwNzA3MDAwODA4MDQwNTA1MDUwMDA4MDgwOCIsInYiOiIxMGwsOHIsNDZ1LDIwbCJ9fQ',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[4,"d"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[28,"r"],[31,"l"]] },
    // 3
    { hint: "This region can only get its arrow from this pair.",
      set: [[2,"d"],[44,"u"]] },
    // 4
    { hint: "This region can only get its arrow from this pair.",
      set: [[15,"r"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
