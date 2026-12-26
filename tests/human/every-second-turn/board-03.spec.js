// Every Second Turn, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjgsIm8iOiIwMTAwMDAwMTAwMDEwMDAwMDAwMDAxMDAwMDEwMDAwMDAwMDAxMDAwMDEwMDAwMDAwMDAxMDAxMDEwMDAxMDAwIiwiZSI6Ijc1In19',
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
    { hint: "Suppose B1–C1 gets a line.\nNow the loop can not turn on the circle at B1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[58,1]] },
    // 8
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 10
    { hint: "Suppose B2–C2 gets a line.\nNow the loop does not turn exactly once between the circle at B1 and the next. So B2–C2 gets a cross.",
      set: [[8,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 14
    { hint: "Suppose C2–D2 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 16
    { hint: "Suppose B3–C3 gets a line.\nNow the loop does not turn exactly once between the circle at B1 and the next. So B3–C3 gets a cross.",
      set: [[15,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 18
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 20
    { hint: "Suppose A5–B5 gets a line.\nNow the loop does not turn exactly once between the circle at B1 and the next. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 22
    { hint: "Suppose A6–B6 gets a line.\nNow the loop does not turn exactly once between the circle at B1 and the next. So A6–B6 gets a cross.",
      set: [[35,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 25
    { hint: "Suppose G7–H7 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G7–H7 gets a cross.",
      set: [[48,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 27
    { hint: "Suppose D1–D2 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[17,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 32
    { hint: "Suppose E1–E2 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So E1–E2 gets a cross.",
      set: [[60,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 34
    { hint: "Suppose F1–F2 gets a line.\nNow the loop does not turn exactly once between the circle at C4 and the next. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 37
    { hint: "Suppose C4–C5 gets a line.\nNow the loop can not turn on the circle at C4. So C4–C5 gets a cross.",
      set: [[82,2]] },
    // 38
    { hint: "Suppose G7–G8 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G7–G8 gets a cross.",
      set: [[110,2]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[102,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 41
    { hint: "Suppose G6–H6 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 43
    { hint: "Suppose F7–F8 gets a line.\nNow the loop does not turn exactly once between the circle at G7 and the next. So F7–F8 gets a cross.",
      set: [[109,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 45
    { hint: "Suppose G5–H5 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 47
    { hint: "Suppose G4–H4 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 49
    { hint: "Suppose G3–H3 gets a line.\nNow the loop does not turn exactly once between the circle at E8 and the next. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 52
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[70,1]] },
    // 53
    { hint: "Suppose F3–G3 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F3–G3 gets a cross.",
      set: [[19,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 55
    { hint: "Suppose D8–E8 gets a line.\nNow the loop can not turn on the circle at E8. So D8–E8 gets a cross.",
      set: [[52,2]] },
    // 56
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[107,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 58
    { hint: "Suppose F2–F3 gets a line.\nNow the loop does not turn exactly once between the circle at F3 and the next. So F2–F3 gets a cross.",
      set: [[69,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 61
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[76,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 64
    { hint: "Suppose D4–E4 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So D4–E4 gets a cross.",
      set: [[24,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 66
    { hint: "Suppose F4–G4 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So F4–G4 gets a cross.",
      set: [[26,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 70
    { hint: "Suppose D5–E5 gets a cross.\nNow the loop can not turn on the circle at E5. So D5–E5 gets a line.",
      set: [[31,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 72
    { hint: "Suppose F5–G5 gets a line.\nNow the loop does not turn exactly once between the circle at D2 and the next. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 76
    { hint: "Suppose D6–D7 gets a line.\nNow the loop can not turn on the circle at D7. So D6–D7 gets a cross.",
      set: [[99,2]] },
    // 77
    { hint: "Suppose C7–C8 gets a line.\nNow the loop does not turn exactly once between the circle at D7 and the next. So C7–C8 gets a cross.",
      set: [[106,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 80
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[43,1],[97,1]] },
    // 81
    { hint: "Suppose B6–C6 gets a cross.\nNow the loop can not turn on the circle at B6. So B6–C6 gets a line.",
      set: [[36,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 83
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[81,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 87
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[46,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 90
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[100,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 94
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[90,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
