// Walls, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjUsImMiOjUsImciOiIwNDAxLi4wMi4uLi4wNi4uLi4uLi4uLi4uLjA0Li4uLi4uMDEuLjAxLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,2],[10,2],[15,2],[20,2]] },
    // 2
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[2,1]] },
    // 3
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,1],[8,1],[9,1]] },
    // 4
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,1]] },
    // 5
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,2],[16,2],[21,2]] },
    // 6
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,1]] },
    // 7
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
