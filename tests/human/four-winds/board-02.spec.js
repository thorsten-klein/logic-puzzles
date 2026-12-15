// Four Winds, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA4Li4uLi4uLi4uLi4uMDQuLjAzLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAyMDIwMjAyIn19',
  steps: [
    // 1
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[1,1],[2,1],[3,1],[4,1]] },
    // 2
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[5,2],[10,2],[15,2],[20,2]] },
    // 3
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,1]] },
    // 4
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
