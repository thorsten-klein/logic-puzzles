// Walls, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMjAzLi4uLjAzLi4uLi4uLi4uLi4uLi4uLi4uMDMwMy4uMDYwMzAwLi4uLi4uLi4uLjAyLi4uLi4uLi4uLi4uMDMuLjAzLi4ifX0',
  steps: [
    // 1
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,2],[12,2]] },
    // 2
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[2,1]] },
    // 3
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2]] },
    // 4
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2]] },
    // 5
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[16,1]] },
    // 6
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1]] },
    // 7
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[13,1]] },
    // 8
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,2]] },
    // 9
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,2],[5,2]] },
    // 10
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,2]] },
    // 11
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[23,2],[29,2],[35,2]] },
    // 12
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[24,2]] },
    // 13
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[30,1]] },
    // 14
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[26,1]] },
    // 15
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,2]] },
    // 16
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,1]] },
    // 17
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[27,1]] },
    // 18
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,2]] },
    // 19
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[28,2]] },
    // 20
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
