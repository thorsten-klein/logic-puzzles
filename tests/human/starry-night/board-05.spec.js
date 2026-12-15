// Starry Night, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('starry-night', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RhcnJ5LW5pZ2h0IiwiZCI6eyJuIjo4LCJyIjoiMDAxMDIwMDIiLCJjIjoiMjIwMTAwMDEiLCJnIjoiMDIwMDAwMDAzMDAwNDAwMDAwMjAwMDAwMjAwNDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[0,4]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[2,1]] },
    // 3
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[3,3]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[4,1]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[5,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[6,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[7,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[9,1]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[10,1]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[11,1]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[13,1]] },
    // 12
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[14,2]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[15,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[16,1]] },
    // 15
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[17,4]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[19,1]] },
    // 17
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[20,3]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[21,1]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[22,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[23,1]] },
    // 21
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[25,3]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[26,1]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[28,1]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[29,1]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[30,1]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[31,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[32,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[33,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[34,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[35,1]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[36,1]] },
    // 32
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[38,3]] },
    // 33
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[39,4]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[40,1]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[41,1]] },
    // 36
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[42,3]] },
    // 37
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[43,2]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[44,1]] },
    // 39
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[45,4]] },
    // 40
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[46,1]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[47,1]] },
    // 42
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[48,1]] },
    // 43
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[49,1]] },
    // 44
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[50,4]] },
    // 45
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[51,1]] },
    // 46
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[52,1]] },
    // 47
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[54,1]] },
    // 48
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[55,2]] },
    // 49
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[56,1]] },
    // 50
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[57,1]] },
    // 51
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[58,1]] },
    // 52
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[59,1]] },
    // 53
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[60,2]] },
    // 54
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[61,1]] },
    // 55
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[62,4]] },
    // 56
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[63,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
