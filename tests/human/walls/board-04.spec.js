// Walls, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLi4uMDMwNS4uLi4wMi4uLi4uLi4uLi4uLjA2MDYwNS4uLi4uLi4uLi4uLi4uMDIuLi4uLi4uLi4uLi4wMjAzMDIuLi4uLi4uLi4uMDIuLjA0Li4uLi4uLi4uLi4uMDEwNCJ9fQ',
  steps: [
    // 1
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 2
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,2]] },
    // 3
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,1],[5,1]] },
    // 4
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,2],[17,2],[24,2]] },
    // 5
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,1],[11,1]] },
    // 6
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2],[27,2],[34,2],[41,2]] },
    // 7
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2],[0,2]] },
    // 8
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[16,2]] },
    // 9
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,2],[28,2],[35,2],[42,2]] },
    // 10
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,2]] },
    // 11
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,2],[29,2],[36,2],[43,2]] },
    // 12
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[37,2],[44,2]] },
    // 13
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[39,1]] },
    // 14
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[25,2]] },
    // 15
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[45,2]] },
    // 16
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,2],[26,2],[19,2]] },
    // 17
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[18,2]] },
    // 18
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
