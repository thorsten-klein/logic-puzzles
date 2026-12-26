// Geradeweg, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLi4uMTEuLjEuLi4uMy4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1–D1 gets a cross.\nThen D1–D2 and D1–E1 get a line: the loop must pass through the cell at D1, and only these sides are open.\nNow the straight line through the circle at D1 can not have length 2. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose D2–E2 gets a cross.\nThen E1–E2 and E2–E3 get a line: the loop must pass through the cell at E2, and only these sides are open.\nNow the straight line through the circle at E2 can not have length 1. So D2–E2 gets a line.",
      set: [[7,1]] },
    // 3
    { hint: "Suppose C2–D2 gets a line.\nNow the straight line through the circle at E2 can not have length 1. So C2–D2 gets a cross.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose A3–B3 gets a cross.\nThen A2–A3 and A3–A4 get a line: the loop must pass through the cell at A3, and only these sides are open.\nNow the straight line through the circle at A3 can not have length 1. So A3–B3 gets a line.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose B3–C3 gets a line.\nNow the straight line through the circle at A3 can not have length 1. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose D1–D2 gets a line.\nThen D2–D3 gets a cross: the cell at D2 already has two lines. No more lines can touch it.\nNow the straight line through the circle at D1 can not have length 2. So D1–D2 gets a cross.",
      set: [[23,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 11
    { hint: "Suppose B1–C1 gets a line.\nNow the straight line through the circle at D1 can not have length 2. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 13
    { hint: "Suppose D3–D4 gets a line.\nNow the straight line through the circle at D3 can not have length 1. So D3–D4 gets a cross.",
      set: [[33,2]] },
    // 14
    { hint: "Suppose D4–D5 gets a line.\nNow the straight line through the circle at D4 can not have length 3. So D4–D5 gets a cross.",
      set: [[38,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[15,1]] },
    // 16
    { hint: "Suppose B4–C4 gets a cross.\nNow the straight line through the circle at D4 can not have length 3. So B4–C4 gets a line.",
      set: [[13,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[37,2]] },
    // 18
    { hint: "Suppose A4–B4 gets a line.\nNow the straight line through the circle at D4 can not have length 3. So A4–B4 gets a cross.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose C3–D3 gets a line.\nThen C2–C3 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 28
    { hint: "Suppose A3–A4 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the straight line through the circle at A3 can not have length 1. So A3–A4 gets a cross.",
      set: [[30,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 35
    { hint: "Suppose A1–A2 gets a line.\nNow the straight line through the circle at A3 can not have length 1. So A1–A2 gets a cross.",
      set: [[20,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
