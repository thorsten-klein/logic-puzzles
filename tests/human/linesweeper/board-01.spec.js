// Linesweeper, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjUsImMiOjUsImciOiIyLi4uLi4uLjcuLi4uLi4uLi4uMy4yLjIuIn19',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[6,2],[7,2],[23,2],[28,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[15,2],[34,2],[39,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[16,2],[17,2],[36,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 7
    { hint: "The loop never passes through a numbered cell.",
      set: [[18,2],[38,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 9
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[11,1],[29,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 13
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[14,1],[33,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 15
    { hint: "Suppose A3–A4 gets a line.\nThen B3–B4, A4–B4 and B4–C4 get a cross: this 2 already sees the loop in 2 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at A4. So A3–A4 gets a cross.",
      set: [[30,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 17
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[13,1],[31,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 19
    { hint: "Suppose B3–C3 gets a line.\nThen C1–C2, C2–C3 and B2–C2 get a cross: this 7 already sees the loop in 7 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at C3. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 21
    { hint: "This 7 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[5,1],[22,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 24
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[4,1],[25,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
