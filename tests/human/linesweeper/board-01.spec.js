// Linesweeper, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLjEuLi4uLi4uMy4uLi4uLi43Li4uLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[1,2],[2,2],[22,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[8,2],[25,2],[30,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[14,2],[15,2],[33,2],[38,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 13
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[9,1],[31,1]] },
    // 14
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[12,1],[35,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[36,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 20
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[7,1],[28,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
