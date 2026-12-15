// Hamusando, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamusando', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFtdXNhbmRvIiwiZCI6eyJuIjo3LCJrIjozLCJ0IjoiMzEwLjAxLiIsImwiOiIxLi4uLi4uIiwiZyI6IjAwMDMwMjAwMjIwMDAwMDAwMDIwMDAyMjMwMDAzMDAwMDAwMDIwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[0,3]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[4,2]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[6,1]] },
    // 6
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[7,2]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[10,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[11,1]] },
    // 9
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[12,3]] },
    // 10
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[13,3]] },
    // 11
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[14,2]] },
    // 12
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[15,3]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[16,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[17,1]] },
    // 15
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[19,2]] },
    // 16
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[20,3]] },
    // 17
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[21,2]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[25,1]] },
    // 19
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[26,3]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[27,1]] },
    // 21
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[29,3]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[30,1]] },
    // 23
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[31,2]] },
    // 24
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[32,2]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[33,1]] },
    // 26
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[34,2]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[35,1]] },
    // 28
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[37,3]] },
    // 29
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[38,2]] },
    // 30
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[39,3]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[40,1]] },
    // 32
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[41,2]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[42,1]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[43,1]] },
    // 35
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[44,3]] },
    // 36
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[45,2]] },
    // 37
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[46,3]] },
    // 38
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[47,2]] },
    // 39
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
