// Geradeweg, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiLi4uLi4yMi4uLi4xLi4zLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C3–D3 gets a cross.\nThen D2–D3 and D3–D4 get a line: the loop must pass through the cell at D3, and only these sides are open.\nNow the straight line through the circle at D3 can not have length 1. So C3–D3 gets a line.",
      set: [[8,1]] },
    // 2
    { hint: "Suppose B3–C3 gets a line.\nNow the straight line through the circle at D3 can not have length 1. So B3–C3 gets a cross.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose B4–C4 gets a cross.\nThen C3–C4 and C4–D4 get a line: the loop must pass through the cell at C4, and only these sides are open.\nNow the straight line through the circle at C4 can not have length 3. So B4–C4 gets a line.",
      set: [[10,1]] },
    // 4
    { hint: "Suppose C2–C3 gets a cross.\nThen C3–C4 gets a line: the line must go on, and this is its only way out.\nNow the straight line through the circle at C4 can not have length 3. So C2–C3 gets a line.",
      set: [[18,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 9
    { hint: "Suppose B2–C2 gets a line.\nNow the straight line through the circle at C2 can not have length 2. So B2–C2 gets a cross.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose A2–B2 gets a line.\nNow the straight line through the circle at B2 can not have length 2. So A2–B2 gets a cross.",
      set: [[3,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[17,1]] },
    // 12
    { hint: "Suppose C2–D2 gets a line.\nNow the straight line through the circle at C2 can not have length 2. So C2–D2 gets a cross.",
      set: [[5,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[0,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose A4–B4 gets a cross.\nNow the straight line through the circle at C4 can not have length 3. So A4–B4 gets a line.",
      set: [[9,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
