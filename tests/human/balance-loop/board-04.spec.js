// Balance Loop, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo3LCJjIjo3LCJrIjoiLi4uLncuYi4uLmIuLi5iLi4uLi4udy4uLmIuLi4uLi4uLi4uLi4udy5iLi4uLi4uLiIsIm4iOiIwMDAwMjA2MDAwMzAwMDMwMDAwMDAwMDAwNTAwMDAwMDAwMDAwMDAwMDcwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[48,1]] },
    // 2
    { hint: "Suppose E1–F1 gets a line.\nNow the lines from the circle at E1 are longer than 2. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[46,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 5
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 7
    { hint: "Suppose C1–D1 gets a line.\nNow the lines from the circle at E1 are longer than 2. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose E2–E3 gets a line.\nNow the two lines from the white circle at E1 can not be equally long. So E2–E3 gets a cross.",
      set: [[53,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 13
    { hint: "Suppose G3–G4 gets a cross.\nNow the lines from the circle at G1 add up to 3, not 6. So G3–G4 gets a line.",
      set: [[62,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose G4–G5 gets a cross.\nNow the lines from the circle at G1 add up to 4, not 6. So G4–G5 gets a line.",
      set: [[69,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose G5–G6 gets a cross.\nNow the lines from the circle at G1 add up to 5, not 6. So G5–G6 gets a line.",
      set: [[76,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose G6–G7 gets a line.\nNow the lines from the circle at G1 are longer than 6. So G6–G7 gets a cross.",
      set: [[83,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 22
    { hint: "Suppose E6–F6 gets a cross.\nNow the lines from the circle at G6 add up to 6, not 7. So E6–F6 gets a line.",
      set: [[34,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2],[82,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 25
    { hint: "Suppose D6–E6 gets a line.\nNow the lines from the circle at G6 are longer than 7. So D6–E6 gets a cross.",
      set: [[33,2]] },
    // 26
    { hint: "Suppose E6–E7 gets a line.\nNow the two lines from the white circle at E6 can not be equally long. So E6–E7 gets a cross.",
      set: [[81,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 29
    { hint: "Suppose E4–E5 gets a cross.\nNow the two lines from the white circle at E6 can not be equally long. So E4–E5 gets a line.",
      set: [[67,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[28,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 32
    { hint: "Suppose E4–F4 gets a line.\nNow the lines from the circle at E4 add up to 3, not 5. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 35
    { hint: "Suppose E3–E4 gets a line.\nNow the lines from the circle at E4 add up to 3, not 5. So E3–E4 gets a cross.",
      set: [[60,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 38
    { hint: "Suppose C4–D4 gets a cross.\nNow the lines from the circle at E4 add up to 3, not 5. So C4–D4 gets a line.",
      set: [[20,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[66,2]] },
    // 40
    { hint: "Suppose B4–C4 gets a cross.\nNow the two lines from the black circle at E4 are equally long. So B4–C4 gets a line.",
      set: [[19,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[65,2]] },
    // 42
    { hint: "Suppose A4–B4 gets a line.\nNow the lines from the circle at E4 are longer than 5. So A4–B4 gets a cross.",
      set: [[18,2]] },
    // 43
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[56,1],[63,1]] },
    // 44
    { hint: "Suppose D2–D3 gets a line.\nNow the two lines from the black circle at D2 are equally long. So D2–D3 gets a cross.",
      set: [[52,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 47
    { hint: "Suppose B2–C2 gets a cross.\nNow the two lines from the black circle at D2 are equally long. So B2–C2 gets a line.",
      set: [[7,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[51,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 51
    { hint: "Suppose A2–B2 gets a line.\nNow the lines from the circle at D2 are longer than 3. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 52
    { hint: "Suppose A5–A6 gets a line.\nNow the lines from the circle at A3 are longer than 3. So A5–A6 gets a cross.",
      set: [[70,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 54
    { hint: "Suppose A2–A3 gets a line.\nNow the two lines from the white circle at A4 can not be equally long. So A2–A3 gets a cross.",
      set: [[49,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
