// Four Winds, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4wMy4uLi4uLi4uLi4uLi4uLi4uLi4uLi4wMi4uMDEuLi4uMDUuLi4uMDEwNDA1Li4uLjA0Li4uLi4uLi4uLjAzLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,2],[11,2]] },
    // 2
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,2]] },
    // 3
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[18,2],[12,2]] },
    // 4
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[13,2]] },
    // 5
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,2]] },
    // 6
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2]] },
    // 7
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[25,2]] },
    // 8
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[28,2]] },
    // 9
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[34,1]] },
    // 10
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,2],[0,2]] },
    // 11
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1]] },
    // 12
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,2]] },
    // 13
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[26,1]] },
    // 14
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,2],[9,2]] },
    // 15
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,2]] },
    // 16
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2]] },
    // 17
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,2]] },
    // 18
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[4,1]] },
    // 19
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[1,2]] },
    // 20
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[5,2]] },
    // 21
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,2]] },
    // 22
    { hint: "This 4 already has enough length this way. The next cell turns the other way.",
      set: [[35,1]] },
    // 23
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
