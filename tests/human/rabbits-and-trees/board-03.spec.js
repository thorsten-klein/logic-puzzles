// Rabbits and Trees, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rabbits-and-trees', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmFiYml0cy1hbmQtdHJlZXMiLCJkIjp7Im4iOjcsImciOiIuLi4uLi4xLi4uLi4uLjAuLjIuLi4uLi4uLi4uLjAuLi4uLi4uMi4uLi4wLi4wLi4uIn19',
  steps: [
    // 1
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[2,3]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[3,1]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[7,3]] },
    // 8
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[8,2]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[9,1]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[10,1]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[11,1]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[12,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[13,1]] },
    // 14
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[15,3]] },
    // 15
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[16,2]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[18,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[19,1]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[20,1]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[21,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[22,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[23,1]] },
    // 22
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[24,2]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[26,3]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[27,1]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[28,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[30,1]] },
    // 28
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[31,3]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[32,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[33,1]] },
    // 31
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[34,2]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[35,1]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[36,1]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[38,1]] },
    // 35
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[39,2]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[40,1]] },
    // 37
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[41,3]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[43,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[44,1]] },
    // 40
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[46,3]] },
    // 41
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[47,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
