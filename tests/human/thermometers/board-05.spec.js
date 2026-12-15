// Thermometers, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('thermometers', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGhlcm1vbWV0ZXJzIiwiZCI6eyJuIjo4LCJyIjoiNywzLDYsNCw0LDQsNiwzIiwiYyI6IjcsNywyLDYsMiwzLDUsNSIsInQiOiIwLjgsMS45LjE3LjI1LDIuMTAuMTguMjYuMzQsMy4xMS4xOS4yNy4zNSw0LjUuNi43LDEzLjEyLDE1LjE0LDMyLjI0LjE2LDIwLjI4LjM2LjQ0LDUzLjQ1LjM3LjI5LjIxLDIyLjIzLDMxLjMwLDQ5LjQxLjMzLDU0LjQ2LjM4LDYzLjU1LjQ3LjM5LDQwLjQ4LjU2LDQyLjUwLDQzLjUxLDYwLjUyLDU4LjU3LDU5LDYyLjYxIn19',
  steps: [
    // 1
    { hint: "Suppose C3 is a filled cell.\nThen C1 and C2 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7 and C8: Column 3 already has its 2 filled cells. The rest stay empty.\nThat is not possible, so C3 must be an empty cell.",
      set: [[18,2]] },
    // 2
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[26,2],[34,2]] },
    // 3
    { hint: "Suppose E5 is a filled cell.\nThen E3 and E4 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7 and E8: Column 5 already has its 2 filled cells. The rest stay empty.\nThat is not possible, so E5 must be an empty cell.",
      set: [[36,2]] },
    // 4
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[44,2]] },
    // 5
    { hint: "Suppose F4 is a filled cell.\nThen F7, F6 and F5 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7 and F8: Column 6 already has its 3 filled cells. The rest stay empty.\nThat is not possible, so F4 must be an empty cell.",
      set: [[29,2]] },
    // 6
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[21,2]] },
    // 7
    { hint: "Row 3 needs 6 filled cells. The open cells must all be filled.",
      set: [[16,1],[17,1],[19,1],[20,1],[22,1],[23,1]] },
    // 8
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[1,1],[9,1]] },
    // 9
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[3,1],[11,1]] },
    // 10
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[32,1],[24,1]] },
    // 11
    { hint: "Suppose H8 is an empty cell.\nThen H7, H6 and H5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7 and H8: Column 8 already has its 5 filled cells. The rest stay empty.\nThat is not possible, so H8 must be a filled cell.",
      set: [[63,1]] },
    // 12
    { hint: "Suppose B6 is an empty cell.\nThen B4, B5, B7 and B8 are filled cells, since column 2 needs 7 filled cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so B6 must be a filled cell.",
      set: [[41,1]] },
    // 13
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[49,1]] },
    // 14
    { hint: "Suppose E1 is an empty cell.\nThen A1, C1, F1, G1 and H1 are filled cells, since row 1 needs 7 filled cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so E1 must be a filled cell.",
      set: [[4,1]] },
    // 15
    { hint: "Column 5 already has its 2 filled cells. The rest stay empty.",
      set: [[12,2],[28,2],[52,2],[60,2]] },
    // 16
    { hint: "Suppose H4 is an empty cell.\nThen B4, D4 and G4 are filled cells, since row 4 needs 4 filled cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so H4 must be a filled cell.",
      set: [[31,1]] },
    // 17
    { hint: "Suppose H5 is a filled cell.\nThen H7 and H6 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7 and H8: Column 8 already has its 5 filled cells. The rest stay empty.\nThat is not possible, so H5 must be an empty cell.",
      set: [[39,2]] },
    // 18
    { hint: "Suppose F1 is an empty cell.\nThen A1, C1, G1 and H1 are filled cells, since row 1 needs 7 filled cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so F1 must be a filled cell.",
      set: [[5,1]] },
    // 19
    { hint: "Suppose F5 is a filled cell.\nThen F7 and F6 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7 and F8: Column 6 already has its 3 filled cells. The rest stay empty.\nThat is not possible, so F5 must be an empty cell.",
      set: [[37,2]] },
    // 20
    { hint: "Row 5 needs 4 filled cells. The open cells must all be filled.",
      set: [[33,1],[35,1],[38,1]] },
    // 21
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[27,1]] },
    // 22
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[54,1],[46,1]] },
    // 23
    { hint: "Suppose D7 is a filled cell.\nThen D6 and D8 are empty cells, since column 4 already has its 6 filled cells. The rest stay empty.\nNow a rule is broken.\nThat is not possible, so D7 must be an empty cell.",
      set: [[51,2]] },
    // 24
    { hint: "Row 7 needs 6 filled cells. The open cells must all be filled.",
      set: [[48,1],[50,1],[53,1],[55,1]] },
    // 25
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[40,1]] },
    // 26
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[42,1]] },
    // 27
    { hint: "Row 6 already has its 4 filled cells. The rest stay empty.",
      set: [[43,2],[45,2],[47,2]] },
    // 28
    { hint: "Column 3 already has its 2 filled cells. The rest stay empty.",
      set: [[2,2],[10,2],[58,2]] },
    // 29
    { hint: "Row 1 needs 7 filled cells. The open cells must all be filled.",
      set: [[0,1],[6,1],[7,1]] },
    // 30
    { hint: "Column 4 needs 6 filled cells. The open cells must all be filled.",
      set: [[59,1]] },
    // 31
    { hint: "Column 7 already has its 5 filled cells. The rest stay empty.",
      set: [[14,2],[30,2],[62,2]] },
    // 32
    { hint: "Row 4 needs 4 filled cells. The open cells must all be filled.",
      set: [[25,1]] },
    // 33
    { hint: "Column 2 already has its 7 filled cells. The rest stay empty.",
      set: [[57,2]] },
    // 34
    { hint: "Column 8 already has its 5 filled cells. The rest stay empty.",
      set: [[15,2]] },
    // 35
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[61,2]] },
    // 36
    { hint: "Row 8 needs 3 filled cells. The open cells must all be filled.",
      set: [[56,1]] },
    // 37
    { hint: "Column 1 already has its 7 filled cells. The rest stay empty.",
      set: [[8,2]] },
    // 38
    { hint: "Row 2 needs 3 filled cells. The open cells must all be filled.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
