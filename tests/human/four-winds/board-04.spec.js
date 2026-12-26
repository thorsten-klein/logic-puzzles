// Four Winds, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NywiYyI6NywiZyI6IjA1Li4uLi4uLi4uLjAwLi4uLi4uLi4wNTAyMDEuLi4uLi4wMi4uLi4uLjA2Li4wNDAzMDQwNC4uLi4uLi4uLi4uLi4uLi4uLjAyLi4uLi4uLi4wMS4uLi4uLi4uLi4wMy4uIn19',
  steps: [
    // 1
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1],[2,1],[3,1]] },
    // 2
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[5,2]] },
    // 3
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2]] },
    // 4
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,1],[9,1],[8,1]] },
    // 5
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,2]] },
    // 6
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[14,2]] },
    // 7
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[18,2]] },
    // 8
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2]] },
    // 9
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2]] },
    // 10
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[27,1]] },
    // 11
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[16,1],[15,1]] },
    // 12
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,1]] },
    // 13
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[28,2],[35,2],[42,2]] },
    // 14
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,2],[37,2],[44,2]] },
    // 15
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,2],[38,2],[45,2]] },
    // 16
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[32,2],[39,2],[46,2]] },
    // 17
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,2],[40,2]] },
    // 18
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,2]] },
    // 19
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[43,2]] },
    // 20
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
