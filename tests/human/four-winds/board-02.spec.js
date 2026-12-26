// Four Winds, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uMDMuLi4uLi4uLi4uMDMuLjA0Li4uLi4uMDQuLi4uLi4wMi4uLi4uLi4uMDIwMi4uIn19',
  steps: [
    // 1
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[14,2],[19,2]] },
    // 2
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[12,1]] },
    // 3
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,1]] },
    // 4
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[2,1],[3,1]] },
    // 5
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,1]] },
    // 6
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,1]] },
    // 7
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,1],[10,1]] },
    // 8
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[18,2]] },
    // 9
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[16,1],[15,1]] },
    // 10
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,1],[20,1]] },
    // 11
    { hint: "This 2 can not reach its total in the other directions. These lines must run out from it.",
      set: [[24,1]] },
    // 12
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,2]] },
    // 13
    { hint: "This 3 can not reach its total in the other directions. These lines must run out from it.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
