// Balance Loop, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo3LCJjIjo3LCJrIjoiLnd3Yi53LmIuLi4uLi4uLi53Yi53Li4udy4uYi4udy4uLi4uLi4uLi4uYncuLi4uLiIsIm4iOiIwMDIwMDAwNjAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA2MDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "Suppose B1–B2 gets a cross.\nThen A1–B1 and B1–C1 get a line: the loop must pass through the cell at B1, and only these sides are open.\nNow the lines from the circle at C1 are longer than 2. So B1–B2 gets a line.",
      set: [[43,1]] },
    // 3
    { hint: "Suppose D1–D2 gets a cross.\nThen C1–D1 and D1–E1 get a line: the loop must pass through the cell at D1, and only these sides are open.\nNow the lines from the circle at C1 are longer than 2. So D1–D2 gets a line.",
      set: [[45,1]] },
    // 4
    { hint: "Suppose D2–D3 gets a line.\nNow the lines from the circle at D3 are longer than 2. So D2–D3 gets a cross.",
      set: [[52,2]] },
    // 5
    { hint: "Suppose B1–C1 gets a cross.\nThen C1–C2 and C1–D1 get a line: the loop must pass through the cell at C1, and only these sides are open.\nNow the two lines from the black circle at D1 are equally long. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[0,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[49,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[50,2]] },
    // 10
    { hint: "Suppose C1–D1 gets a line.\nNow the two lines from the white circle at B1 can not be equally long. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose E1–F1 gets a cross.\nNow the two lines from the black circle at D1 are equally long. So E1–F1 gets a line.",
      set: [[4,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 15
    { hint: "Suppose F1–G1 gets a line.\nNow the two lines from the white circle at F1 can not be equally long. So F1–G1 gets a cross.",
      set: [[5,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 18
    { hint: "Suppose C2–C3 gets a line.\nNow the two lines from the white circle at C1 can not be equally long. So C2–C3 gets a cross.",
      set: [[51,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 21
    { hint: "Suppose F2–F3 gets a cross.\nNow the two lines from the white circle at F1 can not be equally long. So F2–F3 gets a line.",
      set: [[54,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[11,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[17,1],[62,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[61,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[60,1]] },
    // 28
    { hint: "Suppose A3–A4 gets a cross.\nNow the two lines from the black circle at A2 are equally long. So A3–A4 gets a line.",
      set: [[56,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 30
    { hint: "Suppose A4–A5 gets a cross.\nNow the lines from the circle at A2 add up to 3, not 6. So A4–A5 gets a line.",
      set: [[63,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 32
    { hint: "Suppose G4–G5 gets a line.\nNow the two lines from the white circle at G3 can not be equally long. So G4–G5 gets a cross.",
      set: [[69,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 34
    { hint: "Suppose E4–F4 gets a cross.\nNow the two lines from the black circle at G4 are equally long. So E4–F4 gets a line.",
      set: [[22,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[67,2]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 37
    { hint: "Suppose C3–D3 gets a cross.\nNow the two lines from the black circle at E3 are equally long. So C3–D3 gets a line.",
      set: [[14,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[66,1]] },
    // 40
    { hint: "Suppose B3–C3 gets a line.\nNow the two lines from the white circle at D3 can not be equally long. So B3–C3 gets a cross.",
      set: [[13,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[65,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 45
    { hint: "Suppose A5–A6 gets a cross.\nNow the lines from the circle at A2 add up to 4, not 6. So A5–A6 gets a line.",
      set: [[70,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 48
    { hint: "Suppose B7–C7 gets a line.\nNow the lines from the circle at A7 are longer than 6. So B7–C7 gets a cross.",
      set: [[37,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 50
    { hint: "Suppose B5–B6 gets a line.\nNow the two lines from the white circle at B7 can not be equally long. So B5–B6 gets a cross.",
      set: [[71,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 52
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[72,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[73,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
