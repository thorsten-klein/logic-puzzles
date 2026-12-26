// Balance Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo2LCJjIjo2LCJrIjoiLndiLi4uYi53Li4udy53Li4uYi4uLi53Li4uLi4uLi5iLmIuIiwibiI6IjAwMDAwMDAwMjAwMDIwMDAwMDMwMDAwMjAwMDAwMDAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2–B2 gets a cross.\nThen A1–A2 and A2–A3 get a line: the loop must pass through the cell at A2, and only these sides are open.\nNow the lines from the circle at A3 are longer than 2. So A2–B2 gets a line.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose B2–C2 gets a line.\nNow the lines from the circle at C2 are longer than 2. So B2–C2 gets a cross.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose A1–A2 gets a line.\nNow the two lines from the black circle at A2 are equally long. So A1–A2 gets a cross.",
      set: [[30,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[31,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 8
    { hint: "Suppose C1–D1 gets a line.\nNow the two lines from the white circle at B1 can not be equally long. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 10
    { hint: "Suppose C2–C3 gets a cross.\nNow the two lines from the black circle at C1 are equally long. So C2–C3 gets a line.",
      set: [[38,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 12
    { hint: "Suppose A3–A4 gets a cross.\nNow the two lines from the black circle at A2 are equally long. So A3–A4 gets a line.",
      set: [[42,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose B3–C3 gets a line.\nNow the two lines from the white circle at C3 can not be equally long. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 16
    { hint: "Suppose C3–C4 gets a line.\nNow the two lines from the white circle at C2 can not be equally long. So C3–C4 gets a cross.",
      set: [[44,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 18
    { hint: "Suppose D3–E3 gets a cross.\nNow the two lines from the white circle at C3 can not be equally long. So D3–E3 gets a line.",
      set: [[13,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[45,2]] },
    // 20
    { hint: "Suppose E3–F3 gets a line.\nNow the two lines from the white circle at C3 can not be equally long. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 21
    { hint: "Suppose A4–A5 gets a line.\nNow the two lines from the white circle at A3 can not be equally long. So A4–A5 gets a cross.",
      set: [[48,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 23
    { hint: "Suppose B4–C4 gets a line.\nNow the lines from the circle at A4 are longer than 3. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 25
    { hint: "Suppose F2–F3 gets a line.\nThen F3–F4 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at F4 are longer than 2. So F2–F3 gets a cross.",
      set: [[41,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[53,1]] },
    // 28
    { hint: "Suppose D4–E4 gets a line.\nNow the lines from the circle at F4 are longer than 2. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 29
    { hint: "Suppose F5–F6 gets a line.\nNow the two lines from the white circle at F4 can not be equally long. So F5–F6 gets a cross.",
      set: [[59,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[58,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2],[52,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 36
    { hint: "Suppose C6–D6 gets a cross.\nNow the two lines from the black circle at E6 are equally long. So C6–D6 gets a line.",
      set: [[27,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 38
    { hint: "Suppose B6–C6 gets a line.\nNow the lines from the circle at E6 are longer than 3. So B6–C6 gets a cross.",
      set: [[26,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 40
    { hint: "Suppose C4–C5 gets a line.\nNow the two lines from the black circle at C6 are equally long. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
