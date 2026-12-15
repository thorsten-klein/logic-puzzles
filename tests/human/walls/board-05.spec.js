// Walls, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('walls', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid2FsbHMiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uMDUuLi4uLi4uLi4uMDcuLi4uLi4uLi4uLi4uLjAyLi4uLi4uMDEuLi4uMDIwMC4uLi4uLi4uLi4wNS4uLi4wMzAyMDUuLi4uLi4wMi4uLi4uLi4uLi4uLjAzLi4wMjA2Li4uLi4uLi4wNC4uLi4uLi4uLi4uLjA1Li4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,1],[10,1],[11,1],[12,1],[13,1],[14,1]] },
    // 2
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1],[4,1],[5,1]] },
    // 3
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,1],[18,1]] },
    // 4
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[19,2]] },
    // 5
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[25,2]] },
    // 6
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[32,1]] },
    // 7
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,1],[28,1]] },
    // 8
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,1]] },
    // 9
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[22,2]] },
    // 10
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,2]] },
    // 11
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[0,2]] },
    // 12
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,1]] },
    // 13
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[41,2]] },
    // 14
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[42,2]] },
    // 15
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[45,1]] },
    // 16
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[40,2]] },
    // 17
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[56,2]] },
    // 18
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[50,1],[51,1],[52,1],[53,1]] },
    // 19
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[26,2]] },
    // 20
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[36,1],[37,1]] },
    // 21
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[27,2]] },
    // 22
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,1]] },
    // 23
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2]] },
    // 24
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 25
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[38,2]] },
    // 26
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[43,2]] },
    // 27
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[47,2],[55,2]] },
    // 28
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[63,1]] },
    // 29
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[44,1]] },
    // 30
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[57,2]] },
    // 31
    { hint: "This 4 already has enough length this way. The next cell turns the other way.",
      set: [[62,1]] },
    // 32
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[60,1],[59,1],[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
