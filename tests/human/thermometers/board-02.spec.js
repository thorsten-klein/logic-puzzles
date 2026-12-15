// Thermometers, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('thermometers', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGhlcm1vbWV0ZXJzIiwiZCI6eyJuIjo1LCJyIjoiMywzLDQsMiw0IiwiYyI6IjMsMyw0LDQsMiIsInQiOiIxNS4xMC41LjAsMS42LjExLDE3LjEyLjcuMiwzLjQsOC4xMywyNC4xOS4xNC45LDE2LjIxLDIzLjE4LDIwLDIyIn19',
  steps: [
    // 1
    { hint: "Suppose E3 is a filled cell.\nThen E5 and E4 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at E1, E2, E3, E4 and E5: Column 5 already has its 2 filled cells. The rest stay empty.\nThat is not possible, so E3 must be an empty cell.",
      set: [[14,2]] },
    // 2
    { hint: "Row 3 needs 4 filled cells. The open cells must all be filled.",
      set: [[10,1],[11,1],[12,1],[13,1]] },
    // 3
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[15,1]] },
    // 4
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[1,1],[6,1]] },
    // 5
    { hint: "Column 2 already has its 3 filled cells. The rest stay empty.",
      set: [[16,2],[21,2]] },
    // 6
    { hint: "Row 5 needs 4 filled cells. The open cells must all be filled.",
      set: [[20,1],[22,1],[23,1],[24,1]] },
    // 7
    { hint: "Column 1 already has its 3 filled cells. The rest stay empty.",
      set: [[0,2],[5,2]] },
    // 8
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[17,1]] },
    // 9
    { hint: "Row 4 already has its 2 filled cells. The rest stay empty.",
      set: [[18,2],[19,2]] },
    // 10
    { hint: "Column 4 needs 4 filled cells. The open cells must all be filled.",
      set: [[3,1],[8,1]] },
    // 11
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[9,2]] },
    // 12
    { hint: "Row 2 needs 3 filled cells. The open cells must all be filled.",
      set: [[7,1]] },
    // 13
    { hint: "Column 3 already has its 4 filled cells. The rest stay empty.",
      set: [[2,2]] },
    // 14
    { hint: "Row 1 needs 3 filled cells. The open cells must all be filled.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
