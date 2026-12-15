// Toichika, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjYsImciOiIwNDAyMDIwMDA3MDEwNDAyMDIwNzA3MDEwNDA0MDIwNzA3MDMwNDA1MDIwNzA3MDMwNTA1MDUwNTA1MDMwNTA1MDYwNjA2MDYiLCJ2IjoiNGQsMjByIn19',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[23,"l"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[3,"d"],[27,"u"]] },
    // 3
    { hint: "This region can only get its arrow from this pair.",
      set: [[34,"u"]] },
    // 4
    { hint: "This region can only get its arrow from this pair.",
      set: [[6,"r"],[11,"l"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
