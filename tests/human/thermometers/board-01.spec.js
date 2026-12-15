// Thermometers, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('thermometers', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGhlcm1vbWV0ZXJzIiwiZCI6eyJuIjo0LCJyIjoiMCwxLDMsNCIsImMiOiIxLDIsMiwzIiwidCI6IjAuNC44LDkuNS4xLDMuMiwxMC42LDE1LjExLjcsMTIuMTMuMTQifX0',
  steps: [
    // 1
    { hint: "Row 1 has no filled cells. All its cells stay empty.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 2
    { hint: "Row 4 needs 4 filled cells. The open cells must all be filled.",
      set: [[12,1],[13,1],[14,1],[15,1]] },
    // 3
    { hint: "Column 1 already has its 1 filled cell. The rest stay empty.",
      set: [[4,2],[8,2]] },
    // 4
    { hint: "Row 3 needs 3 filled cells. The open cells must all be filled.",
      set: [[9,1],[10,1],[11,1]] },
    // 5
    { hint: "Column 2 already has its 2 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 6
    { hint: "Column 3 already has its 2 filled cells. The rest stay empty.",
      set: [[6,2]] },
    // 7
    { hint: "Row 2 needs 1 filled cell. The open cells must all be filled.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
