// Linesweeper, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uMjAuLjUuLi4uNS4uLi4uLi4uLi4uLi4uLjEuLjQuLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[3,2],[4,2],[34,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 3
    { hint: "A 0 means the loop avoids every cell around it.",
      set: [[8,2],[9,2],[40,2],[41,2]] },
    // 4
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[2,1],[33,1]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[6,2],[7,2],[32,2],[38,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 8
    { hint: "This 5 already sees the loop in 5 cells. The loop avoids the other cells around it.",
      set: [[5,2],[10,2],[11,2],[12,2],[31,2],[37,2],[43,2],[44,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 13
    { hint: "The loop never passes through a numbered cell.",
      set: [[24,2],[53,2],[59,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 15
    { hint: "The loop never passes through a numbered cell.",
      set: [[26,2],[27,2],[56,2]] },
    // 16
    { hint: "Suppose D5–E5 gets a line.\nThen E3–E4, E4–E5, D4–E4, E4–F4, F3–F4, E5–E6 and D6–E6 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at E5. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose D6–E6 gets a line.\nThen E3–E4, E4–E5, D4–E4, E4–F4, F3–F4 and E5–E6 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at E6. So D6–E6 gets a cross.",
      set: [[28,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 21
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[22,1],[51,1]] },
    // 22
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[25,1],[55,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 27
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[16,1],[49,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 31
    { hint: "Suppose F3–F4 gets a line.\nThen E3–E4, D4–E4 and E4–F4 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at F4. So F3–F4 gets a cross.",
      set: [[47,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 34
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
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
