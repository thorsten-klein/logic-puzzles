// Rabbits and Trees, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rabbits-and-trees', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicmFiYml0cy1hbmQtdHJlZXMiLCJkIjp7Im4iOjgsImciOiIuLi4uLi4uLi4uLi4uLi4wLi4uLjIuMi4uLjAuLi4uLjEuLi4yLi4uMS4uLjIuLjEuMi4uLi4uLi4uLi4wMC4uIn19',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[2,2]] },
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
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[7,1]] },
    // 9
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[8,2]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[10,3]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[11,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[13,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[14,1]] },
    // 16
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[16,3]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[17,1]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[18,1]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[19,1]] },
    // 20
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[21,2]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[23,1]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[24,1]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[27,3]] },
    // 25
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[28,2]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[29,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[30,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[31,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[33,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[34,1]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[35,1]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[37,1]] },
    // 33
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[38,2]] },
    // 34
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[39,3]] },
    // 35
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[41,2]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[42,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[43,1]] },
    // 38
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[45,3]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[46,1]] },
    // 40
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[48,1]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[50,1]] },
    // 42
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[51,2]] },
    // 43
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[52,3]] },
    // 44
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[53,1]] },
    // 45
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[54,1]] },
    // 46
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[55,1]] },
    // 47
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[56,1]] },
    // 48
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[57,1]] },
    // 49
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[58,1]] },
    // 50
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[59,1]] },
    // 51
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[62,3]] },
    // 52
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[63,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
