// Rimotoejji, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6OCwiYyI6IjAwMDUwMzAyMDAwMDAyMDA1MDAwMzAwMDAwMDAxMDAwMDUwMDAwMDAwMDA1MDA1MDAifX0',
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
    { hint: "Suppose D1–E1 gets a cross.\nNow the clue in row 1, column 4 can no longer be right. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 6
    { hint: "Suppose F1–G1 gets a cross.\nNow the clue in row 1, column 6 can no longer be right. So F1–G1 gets a line.",
      set: [[5,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 8
    { hint: "Suppose A2–B2 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A2–B2 gets a cross.",
      set: [[7,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 10
    { hint: "Suppose G2–H2 gets a line.\nNow the clue in row 2, column 7 can no longer be right. So G2–H2 gets a cross.",
      set: [[13,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[70,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 13
    { hint: "Suppose A3–B3 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 15
    { hint: "Suppose G3–H3 gets a line.\nNow the clue in row 2, column 7 can no longer be right. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 17
    { hint: "Suppose A4–B4 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A4–B4 gets a cross.",
      set: [[21,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 19
    { hint: "Suppose G4–H4 gets a line.\nNow the clue in row 2, column 7 can no longer be right. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 21
    { hint: "Suppose A5–B5 gets a line.\nNow the clue in row 5, column 1 can no longer be right. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 23
    { hint: "Suppose E1–E2 gets a line.\nNow the clue in row 1, column 6 can no longer be right. So E1–E2 gets a cross.",
      set: [[60,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 26
    { hint: "Suppose E3–E4 gets a line.\nNow the clue in row 3, column 7 can no longer be right. So E3–E4 gets a cross.",
      set: [[76,2]] },
    // 27
    { hint: "Suppose F3–F4 gets a line.\nNow the clue in row 3, column 7 can no longer be right. So F3–F4 gets a cross.",
      set: [[77,2]] },
    // 28
    { hint: "Suppose G3–G4 gets a line.\nNow the clue in row 3, column 7 can no longer be right. So G3–G4 gets a cross.",
      set: [[78,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[86,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[69,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[68,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[67,2]] },
    // 38
    { hint: "Suppose F5–G5 gets a cross.\nNow the clue in row 5, column 6 can no longer be right. So F5–G5 gets a line.",
      set: [[33,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[94,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[85,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 43
    { hint: "Suppose B1–B2 gets a line.\nNow the clue in row 1, column 4 can no longer be right. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 45
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[65,1]] },
    // 46
    { hint: "Suppose C1–C2 gets a line.\nNow the clue in row 1, column 4 can no longer be right. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 51
    { hint: "Suppose C3–D3 gets a cross.\nNow the clue in row 3, column 3 can no longer be right. So C3–D3 gets a line.",
      set: [[16,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 58
    { hint: "Suppose C4–D4 gets a line.\nNow the clue in row 3, column 3 can no longer be right. So C4–D4 gets a cross.",
      set: [[23,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 60
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[24,1],[83,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[29,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 64
    { hint: "Suppose C5–D5 gets a line.\nNow the clue in row 3, column 3 can no longer be right. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[36,2]] },
    // 67
    { hint: "Suppose C6–D6 gets a line.\nNow the clue in row 3, column 3 can no longer be right. So C6–D6 gets a cross.",
      set: [[37,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 69
    { hint: "Suppose B7–C7 gets a cross.\nNow the clue in row 7, column 2 can no longer be right. So B7–C7 gets a line.",
      set: [[43,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[106,2]] },
    // 71
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[51,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 73
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[97,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 77
    { hint: "Suppose D7–D8 gets a cross.\nNow the clue in row 7, column 2 can no longer be right. So D7–D8 gets a line.",
      set: [[107,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 79
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[108,1]] },
    // 80
    { hint: "Suppose E7–F7 gets a line.\nThen F7–F8 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the clue in row 7, column 5 can no longer be right. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 81
    { hint: "Suppose F7–F8 gets a line.\nNow the clue in row 7, column 5 can no longer be right. So F7–F8 gets a cross.",
      set: [[109,2]] },
    // 82
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[101,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 85
    { hint: "Suppose E6–F6 gets a line.\nNow the clue in row 7, column 5 can no longer be right. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 86
    { hint: "Suppose E5–F5 gets a cross.\nNow the clue in row 7, column 5 can no longer be right. So E5–F5 gets a line.",
      set: [[32,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 89
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[31,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 92
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 96
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
