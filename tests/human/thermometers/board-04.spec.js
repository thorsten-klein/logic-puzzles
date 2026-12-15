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
    { hint: "Suppose E1 is an empty cell.\nThen F1 and G1 are filled cells, since row 1 needs 4 filled cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so E1 must be a filled cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose G3 is an empty cell.\nThen G4 and G5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at G1, G2, G3, G4, G5, G6 and G7: Column 7 already has its 5 filled cells. The rest stay empty.\nThat is not possible, so G3 must be a filled cell.",
      set: [[20,1]] },
    // 10
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[6,1],[13,1]] },
    // 11
    { hint: "Row 1 already has its 4 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose F4 is a filled cell.\nThen F2 and F3 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F2, F3, F4, F5, F6 and F7: Column 6 already has its 2 filled cells. The rest stay empty.\nThat is not possible, so F4 must be an empty cell.",
      set: [[26,2]] },
    // 13
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[33,2],[40,2]] },
    // 14
    { hint: "Suppose A5 is a filled cell.\nThen A2, A3, A4 and A6 are empty cells, since column 1 already has its 2 filled cells. The rest stay empty.\nThen D2, E2 and F2 are filled cells, since row 2 needs 5 filled cells. The open cells must all be filled.\nThen E3 is a filled cell, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken.\nThat is not possible, so A5 must be an empty cell.",
      set: [[28,2]] },
    // 15
    { hint: "Row 5 needs 5 filled cells. The open cells must all be filled.",
      set: [[31,1],[32,1],[34,1]] },
    // 16
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[27,1]] },
    // 17
    { hint: "Column 7 already has its 5 filled cells. The rest stay empty.",
      set: [[41,2],[48,2]] },
    // 18
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[35,2]] },
    // 19
    { hint: "Row 6 needs 4 filled cells. The open cells must all be filled.",
      set: [[38,1],[39,1]] },
    // 20
    { hint: "Suppose D4 is a filled cell.\nThen A4 and E4 are empty cells, since row 4 already has its 3 filled cells. The rest stay empty.\nNow a rule is broken.\nThat is not possible, so D4 must be an empty cell.",
      set: [[24,2]] },
    // 21
    { hint: "Column 4 needs 6 filled cells. The open cells must all be filled.",
      set: [[10,1],[17,1],[45,1]] },
    // 22
    { hint: "Row 7 already has its 4 filled cells. The rest stay empty.",
      set: [[46,2],[47,2]] },
    // 23
    { hint: "Column 6 needs 2 filled cells. The open cells must all be filled.",
      set: [[12,1],[19,1]] },
    // 24
    { hint: "Row 3 already has its 4 filled cells. The rest stay empty.",
      set: [[14,2],[18,2]] },
    // 25
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[11,2]] },
    // 26
    { hint: "Row 2 needs 5 filled cells. The open cells must all be filled.",
      set: [[7,1]] },
    // 27
    { hint: "Column 1 already has its 2 filled cells. The rest stay empty.",
      set: [[21,2]] },
    // 28
    { hint: "Row 4 needs 3 filled cells. The open cells must all be filled.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
