// Rabbits and Trees, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rabbits-and-trees', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicmFiYml0cy1hbmQtdHJlZXMiLCJkIjp7Im4iOjksImciOiIuLi4uLi4yMjIuLi4uLi4uMS4uLjAxLi4uLi4uLi4uMi4uLjIuMi4uLi4uMS4uLi4uLi4uMi4uLi4uLi4uMi4xMi4xLi4uLi4xMi4uMS4uLi4ifX0',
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
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[9,2]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[10,1]] },
    // 9
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[11,3]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[12,1]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[13,1]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[14,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[15,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[17,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[18,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[19,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[22,1]] },
    // 18
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[23,3]] },
    // 19
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[24,2]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[25,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[26,1]] },
    // 22
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[27,3]] },
    // 23
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[28,2]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[29,1]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[30,1]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[32,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[33,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[34,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[36,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[38,1]] },
    // 31
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[39,2]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[40,1]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[41,1]] },
    // 34
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[42,3]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[44,1]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[45,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[46,1]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[47,1]] },
    // 39
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[48,3]] },
    // 40
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[49,2]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[50,1]] },
    // 42
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[51,1]] },
    // 43
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[53,1]] },
    // 44
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[54,1]] },
    // 45
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[55,1]] },
    // 46
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[56,1]] },
    // 47
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[57,1]] },
    // 48
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[58,3]] },
    // 49
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[59,1]] },
    // 50
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[60,1]] },
    // 51
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[62,2]] },
    // 52
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[65,1]] },
    // 53
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[67,1]] },
    // 54
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[68,1]] },
    // 55
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[69,1]] },
    // 56
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[70,2]] },
    // 57
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[71,3]] },
    // 58
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[74,1]] },
    // 59
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[75,1]] },
    // 60
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[77,2]] },
    // 61
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[78,1]] },
    // 62
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[79,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
