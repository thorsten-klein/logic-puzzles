// Every Second Turn, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjgsIm8iOiIwMDAwMDAwMTAxMDAwMDAwMDAwMDAxMDAwMDAxMDAwMDAwMTAwMTAwMTAwMDAwMDAwMDEwMDAxMDEwMDAxMDAwIiwiZSI6IjgwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 5
    { hint: "Suppose A2–B2 gets a line.\nNow the loop does not turn exactly once between the circle at B2 and the next. So A2–B2 gets a cross.",
      set: [[7,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 7
    { hint: "Suppose G7–H7 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G7–H7 gets a cross.",
      set: [[48,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 9
    { hint: "Suppose B1–B2 gets a line.\nNow the loop does not turn exactly once between the circle at B2 and the next. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[65,1]] },
    // 12
    { hint: "Suppose A3–B3 gets a line.\nNow the loop does not turn exactly once between the circle at B2 and the next. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose C1–C2 gets a line.\nNow the loop does not turn exactly once between the circle at B2 and the next. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 17
    { hint: "Suppose A6–A7 gets a line.\nNow the loop does not turn exactly once between the circle at A6 and the next. So A6–A7 gets a cross.",
      set: [[96,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[35,1],[88,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[105,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 23
    { hint: "Suppose D1–D2 gets a line.\nNow the loop does not turn exactly once between the circle at A6 and the next. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 25
    { hint: "Suppose E1–E2 gets a line.\nNow the loop does not turn exactly once between the circle at A6 and the next. So E1–E2 gets a cross.",
      set: [[60,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 27
    { hint: "Suppose F1–F2 gets a line.\nNow the loop does not turn exactly once between the circle at A6 and the next. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 30
    { hint: "Suppose B6–B7 gets a line.\nNow the loop does not turn exactly once between the circle at A6 and the next. So B6–B7 gets a cross.",
      set: [[97,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 34
    { hint: "Suppose C7–D7 gets a line.\nNow the loop can not turn on the circle at C7. So C7–D7 gets a cross.",
      set: [[44,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 36
    { hint: "Suppose D8–E8 gets a line.\nNow the loop does not turn exactly once between the circle at A8 and the next. So D8–E8 gets a cross.",
      set: [[52,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 38
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[108,1]] },
    // 39
    { hint: "Suppose D7–E7 gets a line.\nNow the loop does not turn exactly once between the circle at A8 and the next. So D7–E7 gets a cross.",
      set: [[45,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 42
    { hint: "Suppose D6–E6 gets a line.\nNow the loop does not turn exactly once between the circle at A8 and the next. So D6–E6 gets a cross.",
      set: [[38,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 44
    { hint: "Suppose C5–D5 gets a line.\nNow the loop does not turn exactly once between the circle at C5 and the next. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 45
    { hint: "Suppose D5–E5 gets a line.\nNow the loop does not turn exactly once between the circle at A8 and the next. So D5–E5 gets a cross.",
      set: [[31,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 47
    { hint: "Suppose D3–D4 gets a line.\nNow the loop can not turn on the circle at D4. So D3–D4 gets a cross.",
      set: [[75,2]] },
    // 48
    { hint: "Suppose C5–C6 gets a line.\nNow the loop does not turn exactly once between the circle at C5 and the next. So C5–C6 gets a cross.",
      set: [[90,2]] },
    // 49
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[82,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 56
    { hint: "Suppose G7–G8 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G7–G8 gets a cross.",
      set: [[110,2]] },
    // 57
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[102,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 60
    { hint: "Suppose G6–H6 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 62
    { hint: "Suppose G5–H5 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 64
    { hint: "Suppose G4–H4 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 66
    { hint: "Suppose G3–H3 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 69
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[70,1]] },
    // 70
    { hint: "Suppose F3–G3 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F3–G3 gets a cross.",
      set: [[19,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 72
    { hint: "Suppose F2–F3 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F2–F3 gets a cross.",
      set: [[69,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 74
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[77,1]] },
    // 75
    { hint: "Suppose F4–G4 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F4–G4 gets a cross.",
      set: [[26,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 77
    { hint: "Suppose F5–G5 gets a line.\nNow the loop does not turn exactly once between the circle at F5 and the next. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 80
    { hint: "Suppose E2–E3 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So E2–E3 gets a cross.",
      set: [[68,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 82
    { hint: "Suppose D2–D3 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So D2–D3 gets a cross.",
      set: [[67,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 85
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[74,1]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 90
    { hint: "Suppose F4–F5 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F4–F5 gets a cross.",
      set: [[85,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 93
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[92,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 95
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
