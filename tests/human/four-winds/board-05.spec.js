// Four Winds, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uMDcuLi4uLi4uLi4uLi4uLi4uMDUwMy4uMDEuLjAxLi4uLjAyLi4uLi4uMDEwMC4uLi4uLi4uLi4wMjAyMDEuLi4uLi4uLjAzLi4uLi4uMDMwNC4uLi4wMC4uLi4uLjAzLi4uLjA0Li4wOC4uLi4uLi4uLi4uLjA2In19',
  steps: [
    // 1
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,1],[11,1],[10,1],[9,1]] },
    // 2
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1],[2,1],[1,1],[0,1]] },
    // 3
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,1],[6,1],[7,1]] },
    // 4
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,1]] },
    // 5
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,2],[30,2]] },
    // 6
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[27,2]] },
    // 7
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[40,2]] },
    // 8
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[41,2],[49,2]] },
    // 9
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[57,1]] },
    // 10
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[35,2]] },
    // 11
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[42,2]] },
    // 12
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[50,1]] },
    // 13
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2]] },
    // 14
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,1]] },
    // 15
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[24,1]] },
    // 16
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,2]] },
    // 17
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[48,2]] },
    // 18
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[46,2]] },
    // 19
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[36,2]] },
    // 20
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,2]] },
    // 21
    { hint: "This 0 already has enough length this way. The next cell turns the other way.",
      set: [[55,1]] },
    // 22
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[52,1]] },
    // 23
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[45,1]] },
    // 24
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[28,2],[20,2]] },
    // 25
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[37,2]] },
    // 26
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[23,2]] },
    // 27
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[58,1],[59,1],[60,1],[61,1],[62,1]] },
    // 28
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[53,1]] },
    // 29
    { hint: "This 4 already has enough length this way. The next cell turns the other way.",
      set: [[38,1]] },
    // 30
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
