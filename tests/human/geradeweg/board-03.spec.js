// Geradeweg, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLjUuNC4uLi4xLi4yLi4uLi4uLi4uLjIyLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose D1–E1 gets a cross.\nThen E1–E2 and E1–F1 get a line: the loop must pass through the cell at E1, and only these sides are open.\nNow the straight line through the circle at E1 can not have length 5. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose E2–F2 gets a cross.\nThen F1–F2 and F2–F3 get a line: the loop must pass through the cell at F2, and only these sides are open.\nNow the straight line through the circle at F2 can not have length 1. So E2–F2 gets a line.",
      set: [[9,1]] },
    // 3
    { hint: "Suppose D2–E2 gets a line.\nNow the straight line through the circle at F2 can not have length 1. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose E1–E2 gets a line.\nThen E2–E3 gets a cross: the cell at E2 already has two lines. No more lines can touch it.\nNow the straight line through the circle at E1 can not have length 5. So E1–E2 gets a cross.",
      set: [[34,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 9
    { hint: "Suppose C1–D1 gets a cross.\nNow the straight line through the circle at E1 can not have length 5. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 11
    { hint: "Suppose B1–C1 gets a cross.\nNow the straight line through the circle at E1 can not have length 5. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 13
    { hint: "Suppose A1–B1 gets a cross.\nNow the straight line through the circle at E1 can not have length 5. So A1–B1 gets a line.",
      set: [[0,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 16
    { hint: "Suppose A2–B2 gets a line.\nNow the straight line through the circle at A2 can not have length 4. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 18
    { hint: "Suppose A3–A4 gets a cross.\nNow the straight line through the circle at A2 can not have length 4. So A3–A4 gets a line.",
      set: [[42,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 20
    { hint: "Suppose A4–A5 gets a cross.\nNow the straight line through the circle at A2 can not have length 4. So A4–A5 gets a line.",
      set: [[48,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 22
    { hint: "Suppose A5–A6 gets a line.\nNow the straight line through the circle at A2 can not have length 4. So A5–A6 gets a cross.",
      set: [[54,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose B5–C5 gets a cross.\nNow the straight line through the circle at B5 can not have length 2. So B5–C5 gets a line.",
      set: [[21,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2],[55,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose C5–D5 gets a line.\nNow the straight line through the circle at B5 can not have length 2. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 29
    { hint: "Suppose C5–C6 gets a line.\nNow the straight line through the circle at C5 can not have length 2. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 32
    { hint: "Suppose C3–C4 gets a cross.\nNow the straight line through the circle at C5 can not have length 2. So C3–C4 gets a line.",
      set: [[44,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[17,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 35
    { hint: "Suppose B3–C3 gets a line.\nNow the straight line through the circle at C3 can not have length 2. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 38
    { hint: "Suppose C2–C3 gets a line.\nNow the straight line through the circle at C3 can not have length 2. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 42
    { hint: "Suppose D3–E3 gets a cross.\nNow the straight line through the circle at C3 can not have length 2. So D3–E3 gets a line.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
