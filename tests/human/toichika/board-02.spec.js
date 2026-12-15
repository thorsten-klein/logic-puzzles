// Toichika, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjUsImciOiIwMTAxMDUwNTA1MDEwMTAwMDAwMDAxMDEwMDAyMDIwMzAzMDMwMjAyMDMwMzAzMDIwNCIsInYiOiIxN3UsMTByIn19',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[9,"d"],[24,"u"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[2,"d"]] },
    // 3
    { hint: "This region can only get its arrow from this pair.",
      set: [[13,"l"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
