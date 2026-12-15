// Toichika, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjcsImciOiIwMjAyMDIwMjAyMDEwMTAyMDIwMjAyMDUwNzAxMDIwMjA4MDIwMjA3MDcwOTA5MDgwNDA0MDcwNzA5MDkwODA0MDQwNDA0MDkwODA4MDAwNDA2MDMwMDAwMDAwMDAwMDYwMyIsInYiOiIxOWQsMzJsLDM3ciw3ZCJ9fQ',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[42,"u"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[29,"r"]] },
    // 3
    { hint: "This region can only get its arrow from this pair.",
      set: [[11,"r"],[13,"l"]] },
    // 4
    { hint: "This region can only get its arrow from this pair.",
      set: [[41,"l"]] },
    // 5
    { hint: "This region can only get its arrow from this pair.",
      set: [[47,"u"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
