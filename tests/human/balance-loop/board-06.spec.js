// Balance Loop, board 06 (size 6, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo2LCJjIjo2LCJrIjoiLi4uLmIuLncuLi4uLi4uLi4uLi4uLncuLi4uLi5iLi5iLmIuIiwibiI6IjAwMDA1MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwNTAwMzAzMCIsImYiOjF9fQ',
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
    { hint: "Suppose C1–D1 gets a cross.\nThen D1–D2 and D1–E1 get a line: the loop must pass through the cell at D1, and only these sides are open.\nNow the two lines from the black circle at E1 are equally long. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose C6–D6 gets a cross.\nThen D5–D6 and D6–E6 get a line: the loop must pass through the cell at D6, and only these sides are open.\nNow the two lines from the black circle at E6 are equally long. So C6–D6 gets a line.",
      set: [[27,1]] },
    // 7
    { hint: "Suppose D6–E6 gets a line.\nNow the lines from the circle at C6 are longer than 3. So D6–E6 gets a cross.",
      set: [[28,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 10
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[24,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 12
    { hint: "Suppose F3–F4 gets a cross.\nNow the two lines from the black circle at F5 are equally long. So F3–F4 gets a line.",
      set: [[47,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose F2–F3 gets a cross.\nNow the lines from the circle at F5 add up to 3, not 5. So F2–F3 gets a line.",
      set: [[41,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose E4–E5 gets a cross.\nNow the two lines from the black circle at E6 are equally long. So E4–E5 gets a line.",
      set: [[52,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 19
    { hint: "Suppose E3–E4 gets a line.\nNow the lines from the circle at E6 are longer than 3. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[40,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 22
    { hint: "Suppose C4–D4 gets a cross.\nNow the two lines from the white circle at E4 can not be equally long. So C4–D4 gets a line.",
      set: [[17,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2],[51,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 28
    { hint: "Suppose B4–C4 gets a line.\nNow the two lines from the white circle at E4 can not be equally long. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 29
    { hint: "Suppose E1–E2 gets a line.\nNow the lines from the circle at E1 add up to 3, not 5. So E1–E2 gets a cross.",
      set: [[34,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 37
    { hint: "Suppose B1–C1 gets a cross.\nNow the lines from the circle at E1 add up to 3, not 5. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 41
    { hint: "Suppose A2–B2 gets a line.\nNow the two lines from the white circle at B2 can not be equally long. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
