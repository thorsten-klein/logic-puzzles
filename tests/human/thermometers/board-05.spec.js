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
    { hint: "Suppose A1 is an empty cell.\nThen A2, A3, A4, A5, A6, A7 and A8 are filled cells, since column 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at A1 has a filled cell above an empty one. So A1 is a filled cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose B1 is an empty cell.\nThen B2, B3, B4, B5, B6, B7 and B8 are filled cells, since column 2 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at B1 has a filled cell above an empty one. So B1 is a filled cell.",
      set: [[1,1]] },
    // 3
    { hint: "Suppose D1 is an empty cell.\nThen D2, D3, D4 and D5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Column 4 needs 6 filled cells. The open cells must all be filled. So D1 is a filled cell.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose E1 is an empty cell.\nThen C1, F1, G1 and H1 are filled cells, since row 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at E1 has a filled cell above an empty one. So E1 is a filled cell.",
      set: [[4,1]] },
    // 5
    { hint: "Suppose F1 is an empty cell.\nThen C1, G1 and H1 are filled cells, since row 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at E1 has a filled cell above an empty one. So F1 is a filled cell.",
      set: [[5,1]] },
    // 6
    { hint: "Suppose G1 is an empty cell.\nThen C1 and H1 are filled cells, since row 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at E1 has a filled cell above an empty one. So G1 is a filled cell.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose B2 is an empty cell.\nThen B3, B4, B5, B6, B7 and B8 are filled cells, since column 2 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at B1 has a filled cell above an empty one. So B2 is a filled cell.",
      set: [[9,1]] },
    // 8
    { hint: "Suppose D2 is an empty cell.\nThen D3, D4 and D5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Column 4 needs 6 filled cells. The open cells must all be filled. So D2 is a filled cell.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose E2 is a filled cell.\nThen F2 is a filled cell, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at B2, D2, E2 and F2: Row 2 already has its 3 filled cells. The rest stay empty. So E2 is an empty cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose G2 is a filled cell.\nThen H2 is a filled cell, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at B2, D2, G2 and H2: Row 2 already has its 3 filled cells. The rest stay empty. So G2 is an empty cell.",
      set: [[14,2]] },
    // 11
    { hint: "Suppose B3 is an empty cell.\nThen B4, B5, B6, B7 and B8 are filled cells, since column 2 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at B1 has a filled cell above an empty one. So B3 is a filled cell.",
      set: [[17,1]] },
    // 12
    { hint: "Suppose C3 is a filled cell.\nThen C1 and C2 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at C1, C2 and C3: Column 3 already has its 2 filled cells. The rest stay empty. So C3 is an empty cell.",
      set: [[18,2]] },
    // 13
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[26,2],[34,2]] },
    // 14
    { hint: "Suppose D3 is an empty cell.\nThen D4 and D5 are empty cells, since a thermometer fills from its bulb. Everything above an empty cell is empty too.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Column 4 needs 6 filled cells. The open cells must all be filled. So D3 is a filled cell.",
      set: [[19,1]] },
    // 15
    { hint: "Suppose F3 is a filled cell.\nThen F7, F6, F5 and F4 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F3, F4, F5, F6 and F7: Column 6 already has its 3 filled cells. The rest stay empty. So F3 is an empty cell.",
      set: [[21,2]] },
    // 16
    { hint: "Row 3 needs 6 filled cells. The open cells must all be filled.",
      set: [[16,1],[20,1],[22,1],[23,1]] },
    // 17
    { hint: "Column 5 already has its 2 filled cells. The rest stay empty.",
      set: [[28,2],[36,2],[44,2],[52,2],[60,2]] },
    // 18
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[32,1],[24,1]] },
    // 19
    { hint: "Suppose F4 is a filled cell.\nThen F7, F6 and F5 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F4, F5, F6 and F7: Column 6 already has its 3 filled cells. The rest stay empty. So F4 is an empty cell.",
      set: [[29,2]] },
    // 20
    { hint: "Suppose H4 is an empty cell.\nThen B4, D4 and G4 are filled cells, since row 4 needs 4 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at H4 has a filled cell above an empty one. So H4 is a filled cell.",
      set: [[31,1]] },
    // 21
    { hint: "Suppose F5 is a filled cell.\nThen F7 and F6 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at F1, F5, F6 and F7: Column 6 already has its 3 filled cells. The rest stay empty. So F5 is an empty cell.",
      set: [[37,2]] },
    // 22
    { hint: "Suppose H5 is a filled cell.\nThen H8, H7 and H6 are filled cells, since a thermometer fills from its bulb. Everything below a filled cell is filled too.\nNow a rule is broken at H3, H4, H5, H6, H7 and H8: Column 8 already has its 5 filled cells. The rest stay empty. So H5 is an empty cell.",
      set: [[39,2]] },
    // 23
    { hint: "Row 5 needs 4 filled cells. The open cells must all be filled.",
      set: [[33,1],[35,1],[38,1]] },
    // 24
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[27,1]] },
    // 25
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[49,1],[41,1]] },
    // 26
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[54,1],[46,1]] },
    // 27
    { hint: "Column 7 already has its 5 filled cells. The rest stay empty.",
      set: [[30,2],[62,2]] },
    // 28
    { hint: "Row 4 needs 4 filled cells. The open cells must all be filled.",
      set: [[25,1]] },
    // 29
    { hint: "Column 2 already has its 7 filled cells. The rest stay empty.",
      set: [[57,2]] },
    // 30
    { hint: "A thermometer fills from its bulb. Everything above an empty cell is empty too.",
      set: [[61,2]] },
    // 31
    { hint: "Suppose A6 is an empty cell.\nThen A2, A7 and A8 are filled cells, since column 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at A6 has a filled cell above an empty one. So A6 is a filled cell.",
      set: [[40,1]] },
    // 32
    { hint: "Suppose A7 is an empty cell.\nThen A2 and A8 are filled cells, since column 1 needs 7 filled cells. The open cells must all be filled.\nNow the thermometer with its bulb at A6 has a filled cell above an empty one. So A7 is a filled cell.",
      set: [[48,1]] },
    // 33
    { hint: "Suppose D7 is a filled cell.\nThen D6 and D8 are empty cells, since column 4 already has its 6 filled cells. The rest stay empty.\nNow the thermometer with its bulb at D6 has a filled cell above an empty one. So D7 is an empty cell.",
      set: [[51,2]] },
    // 34
    { hint: "Row 7 needs 6 filled cells. The open cells must all be filled.",
      set: [[50,1],[53,1],[55,1]] },
    // 35
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[63,1]] },
    // 36
    { hint: "A thermometer fills from its bulb. Everything below a filled cell is filled too.",
      set: [[42,1]] },
    // 37
    { hint: "Row 6 already has its 4 filled cells. The rest stay empty.",
      set: [[43,2],[45,2],[47,2]] },
    // 38
    { hint: "Column 3 already has its 2 filled cells. The rest stay empty.",
      set: [[2,2],[10,2],[58,2]] },
    // 39
    { hint: "Row 1 needs 7 filled cells. The open cells must all be filled.",
      set: [[7,1]] },
    // 40
    { hint: "Row 8 needs 3 filled cells. The open cells must all be filled.",
      set: [[56,1],[59,1]] },
    // 41
    { hint: "Column 1 already has its 7 filled cells. The rest stay empty.",
      set: [[8,2]] },
    // 42
    { hint: "Column 6 needs 3 filled cells. The open cells must all be filled.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
