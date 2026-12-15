// Hamusando, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamusando', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGFtdXNhbmRvIiwiZCI6eyJuIjo4LCJrIjoyLCJ0IjoiMC4uLi4uLi4iLCJsIjoiLi4uLi4uMC4iLCJnIjoiMDAwMDIwMzMwMDAyMDMyMzAwMzAwMzIwMDAyMjAwMDAzMDAwMDIwMDAwMDAwMjAwMDMyMDAwMDAwMzMwMjAwMiJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[3,1]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[5,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[8,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[9,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[10,1]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[12,1]] },
    // 10
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[16,2]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[17,1]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[19,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[20,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[23,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[24,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[25,1]] },
    // 17
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[28,3]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[29,1]] },
    // 19
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[30,3]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[31,1]] },
    // 21
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[33,2]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[34,1]] },
    // 23
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[35,3]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[36,1]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[38,1]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[39,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[40,1]] },
    // 28
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[41,2]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[42,1]] },
    // 30
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[43,3]] },
    // 31
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[44,3]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[46,1]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[47,1]] },
    // 34
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[48,3]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[51,1]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[52,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[53,1]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[54,1]] },
    // 39
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[55,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
