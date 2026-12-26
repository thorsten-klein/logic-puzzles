// Walls, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDEwMDAwLi4uLi4uMDIwMDA3Li4uLi4uMDQuLi4uLi4wMi4uLi4uLi4uMDIwMSJ9fQ',
  steps: [
    // 1
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,1]] },
    // 2
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 3
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[0,2]] },
    // 4
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,1],[12,1],[13,1]] },
    // 5
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,1]] },
    // 6
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[5,2]] },
    // 7
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,2],[20,2]] },
    // 8
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2]] },
    // 9
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,1],[16,1]] },
    // 10
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,1],[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
