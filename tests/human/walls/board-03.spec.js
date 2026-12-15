// Walls, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMS4uMDEwNDA1MDIwNC4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDQuLjAzLi4uLi4uLi4uLjAxMDQuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 2
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[8,1]] },
    // 3
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,2],[15,2],[21,2],[27,2]] },
    // 4
    { hint: "This 4 already has enough length this way. The next cell turns the other way.",
      set: [[33,1]] },
    // 5
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,2],[16,2],[22,2],[28,2],[34,2]] },
    // 6
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,2],[17,2]] },
    // 7
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,2],[18,2]] },
    // 8
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,2],[35,2]] },
    // 9
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2]] },
    // 10
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,1]] },
    // 11
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,1]] },
    // 12
    { hint: "This 4 already has enough length this way. The next cell turns the other way.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
