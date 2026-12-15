// Dotchi-Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjUsImciOiIwMjAyMDEwMTAxMDIwMjAxMDEwMTAyMDIwMTAxMDEwMjAyMDAwMDAzMDIwMjAwMDQwMyIsIm0iOiIyMDEyMDAwMTAwMTAxMDAxMDAwMDAyMDEwIn19',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[2,2],[3,2],[23,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[22,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[16,2],[17,2],[36,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[30,1]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[31,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[32,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[37,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 21
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[38,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 23
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[28,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
