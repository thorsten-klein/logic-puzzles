// Rimotoejji, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6NiwiYyI6IjAwMDA1MDAwMDAwMDAwMzUwMDAxMDUwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Suppose E4–F4 gets a line.\nNow the clue in row 4, column 5 can no longer be right. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[53,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 8
    { hint: "Suppose E3–F3 gets a line.\nNow the clue in row 4, column 5 can no longer be right. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 11
    { hint: "Suppose B1–B2 gets a line.\nNow the clue in row 1, column 5 can no longer be right. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 13
    { hint: "Suppose C1–C2 gets a line.\nNow the clue in row 1, column 5 can no longer be right. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 15
    { hint: "Suppose D1–D2 gets a line.\nNow the clue in row 1, column 5 can no longer be right. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 19
    { hint: "Suppose C3–C4 gets a line.\nNow the clue in row 3, column 5 can no longer be right. So C3–C4 gets a cross.",
      set: [[44,2]] },
    // 20
    { hint: "Suppose D3–D4 gets a line.\nNow the clue in row 3, column 5 can no longer be right. So D3–D4 gets a cross.",
      set: [[45,2]] },
    // 21
    { hint: "Suppose E3–E4 gets a line.\nNow the clue in row 3, column 5 can no longer be right. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[52,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[42,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 35
    { hint: "Suppose A4–B4 gets a line.\nNow the clue in row 4, column 1 can no longer be right. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 37
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[49,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 39
    { hint: "Suppose B5–C5 gets a cross.\nNow the clue in row 5, column 2 can no longer be right. So B5–C5 gets a line.",
      set: [[21,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 45
    { hint: "Suppose C5–C6 gets a line.\nNow the clue in row 5, column 2 can no longer be right. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
