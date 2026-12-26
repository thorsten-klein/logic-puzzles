// Thermometers, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('thermometers', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGhlcm1vbWV0ZXJzIiwiZCI6eyJuIjo2LCJyIjoiNSwyLDQsNSwzLDYiLCJjIjoiNiwzLDUsNCw1LDIiLCJ0IjoiMC42LjEyLjE4LDQuMy4yLjEsNS4xMS4xNyw3LjguOSwxMC4xNiwxNC4xMywxNS4yMSwyMC4xOSwyMi4yMywyNC4zMCwyNy4yNi4yNSwyOC4yOSwzNC4zMy4zMi4zMSwzNSJ9fQ',
  steps: [
    // 1
    { hint: "Row 6 needs 6 filled cells. The open cells must all be filled.",
      set: [[30,1],[31,1],[32,1],[33,1],[34,1],[35,1]] },
    // 2
    { hint: "Column 1 needs 6 filled cells. The open cells must all be filled.",
      set: [[0,1],[6,1],[12,1],[18,1],[24,1]] },
    // 3
    { hint: "Suppose C1 is an empty cell.\nThen B1, D1, E1 and F1 are filled cells, since row 1 needs 5 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at E1 has a filled cell above an empty one. So C1 is a filled cell.",
      set: [[2,1]] },
    // 4
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[4,1],[3,1]] },
    // 5
    { hint: "Suppose C2 is a filled cell.\nThen B2 is a filled cell, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at A2, B2 and C2: Row 2 already has its 2 filled cells. The rest stay empty. So C2 is an empty cell.",
      set: [[8,2]] },
    // 6
    { hint: "Column 3 needs 5 filled cells. The open cells must all be filled.",
      set: [[14,1],[20,1],[26,1]] },
    // 7
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[9,2]] },
    // 8
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[27,1]] },
    // 9
    { hint: "Row 5 already has its 3 filled cells. The rest stay empty.",
      set: [[25,2],[28,2],[29,2]] },
    // 10
    { hint: "Column 5 needs 5 filled cells. The open cells must all be filled.",
      set: [[10,1],[16,1],[22,1]] },
    // 11
    { hint: "Row 2 already has its 2 filled cells. The rest stay empty.",
      set: [[7,2],[11,2]] },
    // 12
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[17,2]] },
    // 13
    { hint: "Suppose D3 is an empty cell.\nThen D4 is a filled cell, since column 4 needs 4 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at D3 has a filled cell above an empty one. So D3 is a filled cell.",
      set: [[15,1]] },
    // 14
    { hint: "Row 3 already has its 4 filled cells. The rest stay empty.",
      set: [[13,2]] },
    // 15
    { hint: "Column 2 needs 3 filled cells. The open cells must all be filled.",
      set: [[1,1],[19,1]] },
    // 16
    { hint: "Row 1 already has its 5 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 17
    { hint: "Column 4 already has its 4 filled cells. The rest stay empty.",
      set: [[21,2]] },
    // 18
    { hint: "Row 4 needs 5 filled cells. The open cells must all be filled.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
