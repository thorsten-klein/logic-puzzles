// Four Winds, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4wNC4uLi4uLjAzLi4uLi4uLi4uLjA4Li4wNy4uLi4uLjA1Li4uLi4uMDIuLi4uLi4uLjA0Li4wMi4uLi4uLi4uLi4wMjA0Li4uLi4uLi4uLjAwMDQuLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,1]] },
    // 2
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,1],[10,1]] },
    // 3
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2],[26,2]] },
    // 4
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,1],[16,1],[17,1]] },
    // 5
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[3,1]] },
    // 6
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,2],[0,2]] },
    // 7
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,1]] },
    // 8
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[13,1]] },
    // 9
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,2]] },
    // 10
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,2],[28,2]] },
    // 11
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[25,2],[32,2]] },
    // 12
    { hint: "This 5 already has enough length this way. The next cell turns the other way.",
      set: [[39,1]] },
    // 13
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[23,1],[24,1]] },
    // 14
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2]] },
    // 15
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[34,2],[41,2],[48,2]] },
    // 16
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,1],[31,1]] },
    // 17
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[37,1],[38,1],[40,1]] },
    // 18
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,1],[8,1]] },
    // 19
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 20
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[44,1],[45,1],[46,1],[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
