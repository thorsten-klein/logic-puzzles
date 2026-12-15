// Linesweeper, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLjIwLi4uLi4uLi4uLi4uLi4uLi4uLi4uNTUuLjMuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[1,2],[2,2],[32,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[3,2],[33,2]] },
    // 3
    { hint: "A 0 means the loop avoids every cell around it.",
      set: [[4,2],[6,2],[7,2],[8,2],[9,2],[34,2],[38,2],[39,2],[40,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 6
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[0,1],[31,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 8
    { hint: "The loop never passes through a numbered cell.",
      set: [[20,2],[21,2],[49,2],[55,2]] },
    // 9
    { hint: "The loop never passes through a numbered cell.",
      set: [[22,2],[50,2],[56,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[24,2],[53,2],[59,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 23
    { hint: "This 5 already sees the loop in 5 cells. The loop avoids the other cells around it.",
      set: [[16,2],[17,2],[43,2],[44,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 30
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[28,1],[58,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 34
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[18,1],[46,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
