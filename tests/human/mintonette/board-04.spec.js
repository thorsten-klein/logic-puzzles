// Mintonette, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6Ii4wNS4uLjAwLi4uLi4xMC4uLjUwLi4uLi4uLi4uLi4uLi4wLi4wLi4uLjAuLjAxLi4uLi4yMTAuMjMxMC4uMTAifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[57,2]] },
    // 3
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the circle at C3 is done with 0 turns, not 4. So C3–D3 gets a cross.",
      set: [[16,2]] },
    // 4
    { hint: "Suppose E7–F7 gets a line.\nNow the line from the circle at E7 is done with 0 turns, not 1. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 5
    { hint: "Suppose A8–B8 gets a line.\nNow the line from the circle at A8 is done with 0 turns, not 1. So A8–B8 gets a cross.",
      set: [[49,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[104,1]] },
    // 7
    { hint: "Suppose B8–C8 gets a line.\nNow the line from the circle at B8 is done with 0 turns, not 2. So B8–C8 gets a cross.",
      set: [[50,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[105,1]] },
    // 9
    { hint: "Suppose A7–B7 gets a line.\nNow the line from the circle at A8 turns more than 1 times. So A7–B7 gets a cross.",
      set: [[42,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 11
    { hint: "Suppose E1–F1 gets a cross.\nThen F1–F2 and F1–G1 get a line: every cell is used, and the cell at F1 has only these two sides open.\nNow the line from the circle at F2 turns more than 0 times. So E1–F1 gets a line.",
      set: [[4,1]] },
    // 12
    { hint: "Suppose F1–F2 gets a line.\nNow the line from the circle at F2 turns more than 0 times. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[62,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[63,1]] },
    // 16
    { hint: "Suppose E8–F8 gets a cross.\nThen F7–F8 and F8–G8 get a line: every cell is used, and the cell at F8 has only these two sides open.\nNow the line from the circle at F7 turns more than 0 times. So E8–F8 gets a line.",
      set: [[53,1]] },
    // 17
    { hint: "Suppose F7–F8 gets a line.\nNow the line from the circle at F7 turns more than 0 times. So F7–F8 gets a cross.",
      set: [[109,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2],[110,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[111,1]] },
    // 21
    { hint: "Suppose E7–E8 gets a line.\nNow the line from the circle at E7 joins two different numbers. So E7–E8 gets a cross.",
      set: [[108,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[51,2],[107,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[106,1]] },
    // 25
    { hint: "Suppose B7–C7 gets a line.\nNow the line from the circle at B8 joins two different numbers. So B7–C7 gets a cross.",
      set: [[43,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 27
    { hint: "Suppose A6–B6 gets a line.\nNow the line from the circle at A8 turns more than 1 times. So A6–B6 gets a cross.",
      set: [[35,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 29
    { hint: "Suppose B6–C6 gets a line.\nNow the line from the circle at B8 is done with 1 turns, not 2. So B6–C6 gets a cross.",
      set: [[36,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 31
    { hint: "Suppose A5–B5 gets a line.\nNow the line from the circle at A8 turns more than 1 times. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 33
    { hint: "Suppose B5–C5 gets a line.\nNow the line from the circle at B8 is done with 1 turns, not 2. So B5–C5 gets a cross.",
      set: [[29,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 35
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the circle at A8 turns more than 1 times. So A4–B4 gets a cross.",
      set: [[21,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 37
    { hint: "Suppose C7–D7 gets a line.\nNow the line from the circle at C8 turns more than 0 times. So C7–D7 gets a cross.",
      set: [[44,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[37,2],[90,2]] },
    // 40
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[45,1],[99,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[100,2]] },
    // 42
    { hint: "Suppose D6–E6 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So D6–E6 gets a cross.",
      set: [[38,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 44
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[39,1],[92,1]] },
    // 45
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[40,2],[93,2],[101,2]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[47,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2],[102,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 49
    { hint: "Suppose C5–D5 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 50
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[82,1]] },
    // 51
    { hint: "Suppose D5–E5 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So D5–E5 gets a cross.",
      set: [[31,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 53
    { hint: "Suppose C4–D4 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So C4–D4 gets a cross.",
      set: [[23,2]] },
    // 54
    { hint: "Suppose D4–E4 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So D4–E4 gets a cross.",
      set: [[24,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 56
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[17,2],[67,2]] },
    // 57
    { hint: "Suppose G6–H6 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 58
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[94,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 60
    { hint: "Suppose F5–G5 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 61
    { hint: "Suppose G5–H5 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 64
    { hint: "Suppose F4–G4 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So F4–G4 gets a cross.",
      set: [[26,2]] },
    // 65
    { hint: "Suppose G4–H4 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 68
    { hint: "Suppose F3–G3 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So F3–G3 gets a cross.",
      set: [[19,2]] },
    // 69
    { hint: "Suppose G3–H3 gets a line.\nNow the line from the circle at G6 turns more than 0 times. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 71
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[13,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 73
    { hint: "Suppose C3–C4 gets a line.\nNow the line from the circle at C3 is done with 0 turns, not 4. So C3–C4 gets a cross.",
      set: [[74,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 75
    { hint: "This cell already has two lines.",
      set: [[73,2]] },
    // 76
    { hint: "Suppose B3–C3 gets a cross.\nThen B2–B3 and A3–B3 get a line: every cell is used, and the cell at B3 has only these two sides open.\nNow the line from the circle at A8 turns more than 1 times. So B3–C3 gets a line.",
      set: [[15,1]] },
    // 77
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[66,2]] },
    // 78
    { hint: "Suppose A3–B3 gets a line.\nNow the line from the circle at C3 is done with 1 turns, not 4. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 80
    { hint: "This cell already has two lines.",
      set: [[7,2]] },
    // 81
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[65,1]] },
    // 82
    { hint: "Suppose C1–C2 gets a line.\nNow the line from the circle at C1 is done with 3 turns, not 4. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 83
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 85
    { hint: "Suppose D1–E1 gets a line.\nNow the line from the circle at C1 is done with 0 turns, not 4. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 88
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 89
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the circle at F2 turns more than 0 times. So E2–F2 gets a cross.",
      set: [[11,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 91
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[69,1]] },
    // 92
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the circle at F2 turns more than 0 times. So E3–F3 gets a cross.",
      set: [[18,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 95
    { hint: "Suppose E4–F4 gets a line.\nNow the line from the circle at F2 turns more than 0 times. So E4–F4 gets a cross.",
      set: [[25,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
