// Mid-Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjUsImMiOiIwMDAwMDAwMDAwMDAxMTAwMDAwMDAwMDAwIiwiZSI6IjUsOCwxMiwzNiJ9fQ',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[5,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[8,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[12,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[36,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[31,2]] },
    // 6
    { hint: "Suppose B3–C3 gets a line.\nNow the dot between A3 and B3 is not in the middle of its straight line. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2],[21,2]] },
    // 9
    { hint: "Suppose C2–D2 gets a line.\nNow the dot between B2 and C2 is not in the middle of its straight line. So C2–D2 gets a cross.",
      set: [[6,2]] },
    // 10
    { hint: "Suppose C3–D3 gets a line.\nNow the dot in the cell at C3 can not be the middle of a straight line. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[32,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 13
    { hint: "Suppose D3–E3 gets a line.\nNow the dot in the cell at D3 can not be the middle of a straight line. So D3–E3 gets a cross.",
      set: [[11,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[33,1]] },
    // 15
    { hint: "Suppose C4–C5 gets a line.\nNow the dot in the cell at C3 can not be the middle of a straight line. So C4–C5 gets a cross.",
      set: [[37,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[38,2]] },
    // 18
    { hint: "Suppose D1–D2 gets a line.\nNow the dot in the cell at D3 can not be the middle of a straight line. So D1–D2 gets a cross.",
      set: [[23,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 20
    { hint: "Suppose A5–B5 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So A5–B5 gets a cross.",
      set: [[16,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 35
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
