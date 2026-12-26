// Thermometers, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('thermometers', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGhlcm1vbWV0ZXJzIiwiZCI6eyJuIjo3LCJyIjoiNCw1LDQsMyw1LDQsNCIsImMiOiIyLDMsNyw2LDQsMiw1IiwidCI6IjMuMi4xLjAsNC41LDYuMTMuMjAuMjcuMzQsNy4xNCw4LjE1LjIyLDkuMTYuMjMsMTAuMTcsMTguMTEsMTIuMTkuMjYuMzMuNDAsMjEuMjguMzUsMjUuMjQsMjkuMzAuMzEuMzIsMzYuMzcuMzgsMzkuNDYsNDEuNDgsNDIuNDMuNDQuNDUsNDcifX0',
  steps: [
    // 1
    { hint: "Column 3 needs 7 filled cells. The open cells must all be filled.",
      set: [[2,1],[9,1],[16,1],[23,1],[30,1],[37,1],[44,1]] },
    // 2
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[3,1]] },
    // 3
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[29,1]] },
    // 4
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[36,1]] },
    // 5
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[42,1],[43,1]] },
    // 6
    { hint: "Column 2 already has its 3 filled cells. The rest stay empty.",
      set: [[1,2],[8,2],[15,2],[22,2]] },
    // 7
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose E1 is an empty cell.\nThen F1 and G1 are filled cells, since row 1 needs 4 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at E1 has a filled cell above an empty one. So E1 is a filled cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose G1 is an empty cell.\nThen G2, G3, G4 and G5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at G1, G2, G3, G4, G5, G6 and G7: Column 7 needs 5 filled cells. The open cells must all be filled. So G1 is a filled cell.",
      set: [[6,1]] },
    // 10
    { hint: "Row 1 already has its 4 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose D2 is an empty cell.\nThen D3, D4, D5, D6 and D7 are filled cells, since column 4 needs 6 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at D2 has a filled cell above an empty one. So D2 is a filled cell.",
      set: [[10,1]] },
    // 12
    { hint: "Suppose F2 is an empty cell.\nThen F3, F4, F5 and F6 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at F1, F2, F3, F4, F5, F6 and F7: Column 6 needs 2 filled cells. The open cells must all be filled. So F2 is a filled cell.",
      set: [[12,1]] },
    // 13
    { hint: "Suppose G2 is an empty cell.\nThen G3, G4 and G5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at G1, G2, G3, G4, G5, G6 and G7: Column 7 needs 5 filled cells. The open cells must all be filled. So G2 is a filled cell.",
      set: [[13,1]] },
    // 14
    { hint: "Suppose A3 is a filled cell.\nThen A2, A4, A5 and A6 are empty cells, since column 1 already has its 2 filled cells. The rest stay empty.\nNow the thermometer with its bulb at A2 has a filled cell above an empty one. So A3 is an empty cell.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose G3 is an empty cell.\nThen G4 and G5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at G1, G2, G3, G4, G5, G6 and G7: Column 7 needs 5 filled cells. The open cells must all be filled. So G3 is a filled cell.",
      set: [[20,1]] },
    // 16
    { hint: "Suppose F4 is a filled cell.\nThen F3, F5, F6 and F7 are empty cells, since column 6 already has its 2 filled cells. The rest stay empty.\nNow the thermometer with its bulb at F2 has a filled cell above an empty one. So F4 is an empty cell.",
      set: [[26,2]] },
    // 17
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[33,2],[40,2]] },
    // 18
    { hint: "Suppose A5 is a filled cell.\nThen A2, A4 and A6 are empty cells, since column 1 already has its 2 filled cells. The rest stay empty.\nNow the thermometer with its bulb at A4 has a filled cell above an empty one. So A5 is an empty cell.",
      set: [[28,2]] },
    // 19
    { hint: "Row 5 needs 5 filled cells. The open cells must all be filled.",
      set: [[31,1],[32,1],[34,1]] },
    // 20
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[27,1]] },
    // 21
    { hint: "Column 7 already has its 5 filled cells. The rest stay empty.",
      set: [[41,2],[48,2]] },
    // 22
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[35,2]] },
    // 23
    { hint: "Row 6 needs 4 filled cells. The open cells must all be filled.",
      set: [[38,1],[39,1]] },
    // 24
    { hint: "Suppose E2 is a filled cell.\nThen E3, E4 and E7 are empty cells, since column 5 already has its 4 filled cells. The rest stay empty.\nNow the thermometer with its bulb at E3 has a filled cell above an empty one. So E2 is an empty cell.",
      set: [[11,2]] },
    // 25
    { hint: "Row 2 needs 5 filled cells. The open cells must all be filled.",
      set: [[7,1]] },
    // 26
    { hint: "Column 1 already has its 2 filled cells. The rest stay empty.",
      set: [[21,2]] },
    // 27
    { hint: "Suppose D4 is a filled cell.\nThen E4 is an empty cell, since row 4 already has its 3 filled cells. The rest stay empty.\nNow the thermometer with its bulb at E4 has a filled cell above an empty one. So D4 is an empty cell.",
      set: [[24,2]] },
    // 28
    { hint: "Row 4 needs 3 filled cells. The open cells must all be filled.",
      set: [[25,1]] },
    // 29
    { hint: "Column 4 needs 6 filled cells. The open cells must all be filled.",
      set: [[17,1],[45,1]] },
    // 30
    { hint: "Row 7 already has its 4 filled cells. The rest stay empty.",
      set: [[46,2],[47,2]] },
    // 31
    { hint: "Column 5 already has its 4 filled cells. The rest stay empty.",
      set: [[18,2]] },
    // 32
    { hint: "Row 3 needs 4 filled cells. The open cells must all be filled.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
