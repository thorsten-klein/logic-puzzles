// Rimotoejji, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6NiwiYyI6IjQwNTAwMDA1MDAwNTAwMDUwMDAwMDAwMDUifX0',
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
    { hint: "Suppose C1–D1 gets a cross.\nNow the clue in row 1, column 3 can no longer be right. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose C2–D2 gets a line.\nNow the clue in row 2, column 3 can no longer be right. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose B1–B2 gets a line.\nNow the clue in row 1, column 1 can no longer be right. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[38,1]] },
    // 11
    { hint: "Suppose B3–C3 gets a cross.\nNow the clue in row 3, column 2 can no longer be right. So B3–C3 gets a line.",
      set: [[11,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[44,2]] },
    // 13
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[42,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 18
    { hint: "Suppose A4–B4 gets a line.\nNow the clue in row 4, column 1 can no longer be right. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[49,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 22
    { hint: "Suppose C4–D4 gets a cross.\nNow the clue in row 1, column 3 can no longer be right. So C4–D4 gets a line.",
      set: [[17,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 24
    { hint: "Suppose D3–D4 gets a cross.\nNow the clue in row 3, column 2 can no longer be right. So D3–D4 gets a line.",
      set: [[45,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[51,2]] },
    // 26
    { hint: "Suppose E5–F5 gets a line.\nThen E5–E6 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the clue in row 5, column 5 can no longer be right. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 28
    { hint: "Suppose E5–E6 gets a line.\nNow the clue in row 5, column 5 can no longer be right. So E5–E6 gets a cross.",
      set: [[58,2]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[52,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 31
    { hint: "Suppose E4–F4 gets a line.\nThen D5–D6 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the clue in row 5, column 5 can no longer be right. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 34
    { hint: "Suppose D5–D6 gets a line.\nNow the clue in row 5, column 5 can no longer be right. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 37
    { hint: "Suppose E3–F3 gets a line.\nThen C5–C6 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the clue in row 5, column 5 can no longer be right. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 40
    { hint: "Suppose B5–B6 gets a line.\nNow the clue in row 5, column 5 can no longer be right. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[3,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
