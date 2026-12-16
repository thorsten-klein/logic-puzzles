// Wataridori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NCwiZyI6IjAyMDIwMjAyMDAwMjAyMDEwMDAwMDAwMDAwMDAwMDAwIiwibyI6IjEuLi4wMDIuLjIuMDAwLi4ifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[4,2],[17,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[14,2]] },
    // 9
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[15,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 12
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[19,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[8,2],[22,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
