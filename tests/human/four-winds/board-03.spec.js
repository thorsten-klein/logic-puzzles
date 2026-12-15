// Four Winds, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxLi4uLi4uMDIuLjAzLi4uLi4uLi4uLi4uLi4wNDAzMDMwMi4uLi4uLi4uLi4uLi4uMDQuLi4uLi4wMi4uMDEwMi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1]] },
    // 2
    { hint: "This 1 already has enough length this way. The next cell turns the other way.",
      set: [[2,2]] },
    // 3
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,2]] },
    // 4
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[22,2],[28,2]] },
    // 5
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,2]] },
    // 6
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[19,2]] },
    // 7
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[23,2]] },
    // 8
    { hint: "This 2 already has enough length this way. The next cell turns the other way.",
      set: [[5,1]] },
    // 9
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[35,2]] },
    // 10
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,1]] },
    // 11
    { hint: "Suppose C5 is a vertical line.\nThen A5 is a horizontal line, since this 4 can not reach its total in the other directions. These lines must run out from it.\nThen B2 is a horizontal line, since this 3 can not reach its total in the other directions. These lines must run out from it.\nNow a rule is broken.\nThat is not possible, so C5 must be a horizontal line.",
      set: [[26,1]] },
    // 12
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[13,1]] },
    // 13
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,2]] },
    // 14
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,2],[18,2]] },
    // 15
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,2]] },
    // 16
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[24,1]] },
    // 17
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[7,1]] },
    // 18
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[27,1]] },
    // 19
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,2],[3,2]] },
    // 20
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[10,2]] },
    // 21
    { hint: "This 3 already has enough length this way. The next cell turns the other way.",
      set: [[34,1]] },
    // 22
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
