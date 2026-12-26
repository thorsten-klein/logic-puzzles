// Water Fun, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('water-fun', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0ZXItZnVuIiwiZCI6eyJuIjo1LCJyIjoiNCwyLDEsNCw0IiwiYyI6IjQsNCwyLDIsMyIsImciOiIwMjAyMDMwNDA0MDIwMjAzMDMwMzAyMDMwMzAzMDUwMTAxMDEwMzA1MDAwMTAzMDMwMyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A1 is a dry cell.\nThen B1 is a dry cell, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A1, B1, C1, D1 and E1: Row 1 needs 4 water cells. The open cells must all be filled. So A1 is a water cell.",
      set: [[0,1]] },
    // 2
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[1,1],[5,1],[6,1],[10,1]] },
    // 3
    { hint: "Row 2 already has its 2 water cells. The rest stay dry.",
      set: [[7,2],[8,2],[9,2]] },
    // 4
    { hint: "Row 3 already has its 1 water cell. The rest stay dry.",
      set: [[11,2],[12,2],[13,2],[14,2]] },
    // 5
    { hint: "Column 2 needs 4 water cells. The open cells must all be filled.",
      set: [[16,1],[21,1]] },
    // 6
    { hint: "Column 5 needs 3 water cells. The open cells must all be filled.",
      set: [[4,1],[19,1],[24,1]] },
    // 7
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[15,1],[17,1]] },
    // 8
    { hint: "Row 4 already has its 4 water cells. The rest stay dry.",
      set: [[18,2]] },
    // 9
    { hint: "Column 1 already has its 4 water cells. The rest stay dry.",
      set: [[20,2]] },
    // 10
    { hint: "Row 5 needs 4 water cells. The open cells must all be filled.",
      set: [[22,1],[23,1]] },
    // 11
    { hint: "Column 3 already has its 2 water cells. The rest stay dry.",
      set: [[2,2]] },
    // 12
    { hint: "Row 1 needs 4 water cells. The open cells must all be filled.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
