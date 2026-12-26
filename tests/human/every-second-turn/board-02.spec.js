// Every Second Turn, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjYsIm8iOiIxMDAwMDAwMDAwMTAxMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDEiLCJlIjoiIn19',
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
    { hint: "Suppose E2–F2 gets a line.\nNow the loop does not turn exactly once between the circle at E2 and the next. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 7
    { hint: "Suppose A5–B5 gets a line.\nNow the loop does not turn exactly once between the circle at B5 and the next. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 9
    { hint: "Suppose E1–E2 gets a line.\nNow the loop does not turn exactly once between the circle at E2 and the next. So E1–E2 gets a cross.",
      set: [[34,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 12
    { hint: "Suppose E3–F3 gets a line.\nNow the loop does not turn exactly once between the circle at E2 and the next. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 14
    { hint: "Suppose D1–D2 gets a line.\nNow the loop does not turn exactly once between the circle at E2 and the next. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose A2–A3 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So A2–A3 gets a cross.",
      set: [[36,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[42,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 20
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[31,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 23
    { hint: "Suppose E4–F4 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 26
    { hint: "Suppose B2–B3 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So B2–B3 gets a cross.",
      set: [[37,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 28
    { hint: "Suppose C2–C3 gets a line.\nNow the loop does not turn exactly once between the circle at A1 and the next. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 31
    { hint: "Suppose B5–B6 gets a line.\nNow the loop does not turn exactly once between the circle at A3 and the next. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[49,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 34
    { hint: "Suppose C5–C6 gets a line.\nNow the loop does not turn exactly once between the circle at A3 and the next. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 36
    { hint: "Suppose D5–D6 gets a line.\nNow the loop does not turn exactly once between the circle at A3 and the next. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[52,1]] },
    // 40
    { hint: "Suppose D4–E4 gets a line.\nNow the loop does not turn exactly once between the circle at D4 and the next. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 43
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[45,1]] },
    // 44
    { hint: "Suppose C4–D4 gets a cross.\nNow the loop can not turn on the circle at D4. So C4–D4 gets a line.",
      set: [[17,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[43,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
