// Toichika, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjgsImciOiIwYjBiMDgwODAyMDIwNDA0MGIwYjA4MDgwMjA0MDQwNDA3MDMwODA4MGEwNDA0MDQwNzA1MDUwNTA0MDQwNjA2MDcwNTA1MDUwNTA2MDYwNjA1MDUwMDAwMDkwMTAxMDEwNTA5MDkwOTA5MDEwMTAxMDkwOTA5MDkwMTAxMDEwMSIsInYiOiIxMHIsNDdsLDMxbCw1bCw1N3UsMHIsNDJyLDEzbCJ9fQ',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[24,"r"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[17,"d"]] },
    // 3
    { hint: "This region can only get its arrow from this pair.",
      set: [[20,"d"],[36,"u"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
