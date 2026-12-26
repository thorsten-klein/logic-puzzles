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
    { hint: "Suppose A1 is a filled cell.\nThen A4, A3 and A2 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at A1, A2, A3 and A4: Column 1 already has its 3 filled cells. The rest stay empty. So A1 is an empty cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose B1 is an empty cell.\nThen B2 and B3 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at B1, B2, B3, B4 and B5: Column 2 needs 3 filled cells. The open cells must all be filled. So B1 is a filled cell.",
      set: [[1,1]] },
    // 3
    { hint: "Suppose D1 is an empty cell.\nThen E1 is an empty cell, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at A1, B1, C1, D1 and E1: Row 1 needs 3 filled cells. The open cells must all be filled. So D1 is a filled cell.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose C2 is an empty cell.\nThen C1, C3, C4 and C5 are filled cells, since column 3 needs 4 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at C4 has a filled cell above an empty one. So C2 is a filled cell.",
      set: [[7,1]] },
    // 5
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[17,1],[12,1]] },
    // 6
    { hint: "Suppose D2 is an empty cell.\nThen D3, D4 and D5 are filled cells, since column 4 needs 4 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at D2 has a filled cell above an empty one. So D2 is a filled cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose E2 is a filled cell.\nThen E5, E4 and E3 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at E2, E3, E4 and E5: Column 5 already has its 2 filled cells. The rest stay empty. So E2 is an empty cell.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose A3 is an empty cell.\nThen A2, A4 and A5 are filled cells, since column 1 needs 3 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at A4 has a filled cell above an empty one. So A3 is a filled cell.",
      set: [[10,1]] },
    // 9
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[15,1]] },
    // 10
    { hint: "Row 4 already has its 2 filled cells. The rest stay empty.",
      set: [[16,2],[18,2],[19,2]] },
    // 11
    { hint: "Column 4 needs 4 filled cells. The open cells must all be filled.",
      set: [[13,1],[23,1]] },
    // 12
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[14,2]] },
    // 13
    { hint: "Row 3 needs 4 filled cells. The open cells must all be filled.",
      set: [[11,1]] },
    // 14
    { hint: "Column 5 needs 2 filled cells. The open cells must all be filled.",
      set: [[4,1],[24,1]] },
    // 15
    { hint: "Row 1 already has its 3 filled cells. The rest stay empty.",
      set: [[2,2]] },
    // 16
    { hint: "Column 3 needs 4 filled cells. The open cells must all be filled.",
      set: [[22,1]] },
    // 17
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[6,1]] },
    // 18
    { hint: "Row 2 already has its 3 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 19
    { hint: "Column 1 needs 3 filled cells. The open cells must all be filled.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
