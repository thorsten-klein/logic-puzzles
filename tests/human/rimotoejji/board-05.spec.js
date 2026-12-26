// Rimotoejji, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6OCwiYyI6IjAwNDAwMDAyMDUwMDAwMjA1MDMwNTAwMDAwMDEwMDMwNTUwMDAwMDUwMDA0MDAwMDAifX0',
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
    { hint: "Suppose C1–D1 gets a cross.\nNow the clue in row 1, column 3 can no longer be right. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose A2–B2 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A2–B2 gets a cross.",
      set: [[7,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 8
    { hint: "Suppose C2–D2 gets a line.\nNow the clue in row 2, column 3 can no longer be right. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose A3–B3 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 11
    { hint: "Suppose C3–D3 gets a line.\nNow the clue in row 3, column 3 can no longer be right. So C3–D3 gets a cross.",
      set: [[16,2]] },
    // 12
    { hint: "Suppose A4–B4 gets a line.\nNow the clue in row 2, column 1 can no longer be right. So A4–B4 gets a cross.",
      set: [[21,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 14
    { hint: "Suppose G4–H4 gets a line.\nNow the clue in row 4, column 7 can no longer be right. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[79,1],[87,1]] },
    // 16
    { hint: "Suppose A5–B5 gets a line.\nNow the clue in row 3, column 1 can no longer be right. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 18
    { hint: "Suppose A6–B6 gets a line.\nNow the clue in row 3, column 1 can no longer be right. So A6–B6 gets a cross.",
      set: [[35,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 21
    { hint: "Suppose D1–D2 gets a line.\nNow the clue in row 1, column 3 can no longer be right. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 24
    { hint: "Suppose E1–E2 gets a line.\nNow the clue in row 1, column 3 can no longer be right. So E1–E2 gets a cross.",
      set: [[60,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 26
    { hint: "Suppose F1–F2 gets a line.\nNow the clue in row 1, column 3 can no longer be right. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 29
    { hint: "Suppose E3–E4 gets a line.\nNow the clue in row 3, column 5 can no longer be right. So E3–E4 gets a cross.",
      set: [[76,2]] },
    // 30
    { hint: "Suppose C5–C6 gets a line.\nNow the clue in row 5, column 3 can no longer be right. So C5–C6 gets a cross.",
      set: [[90,2]] },
    // 31
    { hint: "Suppose C7–C8 gets a line.\nNow the clue in row 7, column 2 can no longer be right. So C7–C8 gets a cross.",
      set: [[106,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[51,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 34
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[43,1],[97,1]] },
    // 35
    { hint: "Suppose D7–D8 gets a line.\nNow the clue in row 7, column 2 can no longer be right. So D7–D8 gets a cross.",
      set: [[107,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 37
    { hint: "Suppose E3–F3 gets a cross.\nThen E2–E3 and D3–E3 get a line: the loop must pass through the cell at E3, and only these sides are open.\nNow the loop closes too early. So E3–F3 gets a line.",
      set: [[18,1]] },
    // 38
    { hint: "Suppose E2–F2 gets a cross.\nNow the clue in row 3, column 5 can no longer be right. So E2–F2 gets a line.",
      set: [[11,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[69,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 44
    { hint: "Suppose C6–D6 gets a cross.\nThen C6–C7 and B6–C6 get a line: the loop must pass through the cell at C6, and only these sides are open.\nNow the loop closes too early. So C6–D6 gets a line.",
      set: [[37,1]] },
    // 45
    { hint: "Suppose F3–F4 gets a cross.\nNow the clue in row 3, column 3 can no longer be right. So F3–F4 gets a line.",
      set: [[77,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 47
    { hint: "Suppose G2–G3 gets a cross.\nThen G3–G4 and G3–H3 get a line: the loop must pass through the cell at G3, and only these sides are open.\nNow the clue in row 3, column 7 can no longer be right. So G2–G3 gets a line.",
      set: [[70,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 54
    { hint: "Suppose F5–G5 gets a cross.\nNow the clue in row 5, column 6 can no longer be right. So F5–G5 gets a line.",
      set: [[33,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[94,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 57
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[85,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 59
    { hint: "Suppose E5–F5 gets a cross.\nNow the clue in row 5, column 5 can no longer be right. So E5–F5 gets a line.",
      set: [[32,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 61
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[84,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 63
    { hint: "Suppose E6–F6 gets a line.\nNow the clue in row 6, column 5 can no longer be right. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 64
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[101,1]] },
    // 65
    { hint: "Suppose G6–H6 gets a cross.\nNow the clue in row 3, column 7 can no longer be right. So G6–H6 gets a line.",
      set: [[41,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[110,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[109,2]] },
    // 72
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[54,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 74
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[45,1],[100,1]] },
    // 75
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[1,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 78
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 81
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 84
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 86
    { hint: "Suppose C4–D4 gets a cross.\nNow the clue in row 2, column 3 can no longer be right. So C4–D4 gets a line.",
      set: [[23,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 89
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[30,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 95
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[31,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
