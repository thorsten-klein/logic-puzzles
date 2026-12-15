// Walls, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLi4uMDUuLi4uLi4uLi4uMDEuLi4uLi4wNC4uLi4wMy4uLi4wMi4uMDIuLi4uMDYuLi4uLi4uLi4uLi4uLi4uMDUuLi4uLi4uLjA1Li4uLi4uLi4wMy4uMDUuLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1]] },
    // 2
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[24,1]] },
    // 3
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[38,1],[39,1]] },
    // 4
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,1],[30,1]] },
    // 5
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[25,1]] },
    // 6
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,1]] },
    // 7
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[16,1]] },
    // 8
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,1]] },
    // 9
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,1],[21,1]] },
    // 10
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[14,1]] },
    // 11
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,1]] },
    // 12
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[19,2]] },
    // 13
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[11,1]] },
    // 14
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[26,1],[27,1]] },
    // 15
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[13,2],[6,2]] },
    // 16
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 17
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,1]] },
    // 18
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,1]] },
    // 19
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[36,1]] },
    // 20
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[40,1]] },
    // 21
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[43,1]] },
    // 22
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[35,2],[28,2]] },
    // 23
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[34,1]] },
    // 24
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[41,1]] },
    // 25
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[45,1],[46,1],[47,1],[48,1]] },
    // 26
    { hint: "Suppose F1 is a horizontal line.\nThen C2 is a horizontal line, since this 4 can not reach its total in the other directions. These lines must run out from it.\nThen A1 is a horizontal line, since this 5 can not reach its total in the other directions. These lines must run out from it.\nNow a rule is broken.\nThat is not possible, so F1 must be a vertical line.",
      set: [[5,2]] },
    // 27
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[0,1]] },
    // 28
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,2]] },
    // 29
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
