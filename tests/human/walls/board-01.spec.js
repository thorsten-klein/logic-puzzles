// Walls, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjQsImMiOjQsImciOiIuLjA0Li4wMy4uLi4uLi4uMDIuLi4uLi4uLi4uMDMwMiJ9fQ',
  steps: [
    // 1
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,2],[9,2]] },
    // 2
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[2,1]] },
    // 3
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2],[11,2]] },
    // 4
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,2]] },
    // 5
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[13,1]] },
    // 6
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
