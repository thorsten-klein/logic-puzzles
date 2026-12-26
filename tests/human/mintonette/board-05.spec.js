// Mintonette, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6OCwiZyI6Ii4uMDA1My4uLi4uLi4uLi4uNC4uLi4uLi4wLjAwLi4uLi4uLi4wMDAyMC4uLjAyMC4uLjMyLi4xNDIuLi4uLjIifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "Suppose D1–E1 gets a line.\nNow the line from the circle at E1 is done with 0 turns, not 4. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose E1–F1 gets a line.\nNow the line from the circle at E1 is done with 0 turns, not 4. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[60,1]] },
    // 6
    { hint: "Suppose A6–B6 gets a line.\nNow the line from the circle at A6 is done with 0 turns, not 1. So A6–B6 gets a cross.",
      set: [[35,2]] },
    // 7
    { hint: "Suppose F6–G6 gets a line.\nNow the line from the circle at G6 is done with 0 turns, not 1. So F6–G6 gets a cross.",
      set: [[40,2]] },
    // 8
    { hint: "Suppose G6–H6 gets a line.\nNow the line from the circle at G6 is done with 0 turns, not 1. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 9
    { hint: "Suppose D7–E7 gets a line.\nNow the line from the circle at D7 is done with 0 turns, not 2. So D7–E7 gets a cross.",
      set: [[45,2]] },
    // 10
    { hint: "Suppose A8–B8 gets a line.\nNow the line from the circle at A8 is done with 0 turns, not 3. So A8–B8 gets a cross.",
      set: [[49,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[104,1]] },
    // 12
    { hint: "Suppose B3–B4 gets a line.\nNow the line from the circle at B3 is done with 0 turns, not 3. So B3–B4 gets a cross.",
      set: [[73,2]] },
    // 13
    { hint: "Suppose G5–G6 gets a line.\nNow the line from the circle at G6 is done with 0 turns, not 1. So G5–G6 gets a cross.",
      set: [[94,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[102,1]] },
    // 15
    { hint: "Suppose G7–H7 gets a line.\nNow the line from the circle at G6 joins two different numbers. So G7–H7 gets a cross.",
      set: [[48,2]] },
    // 16
    { hint: "Suppose A6–A7 gets a line.\nNow the line from the circle at A6 is done with 0 turns, not 1. So A6–A7 gets a cross.",
      set: [[96,2]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[88,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 19
    { hint: "Suppose B6–B7 gets a line.\nNow the line from the circle at A8 is done with 2 turns, not 3. So B6–B7 gets a cross.",
      set: [[97,2]] },
    // 20
    { hint: "Suppose B7–B8 gets a line.\nNow the line from the circle at A8 is done with 2 turns, not 3. So B7–B8 gets a cross.",
      set: [[105,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[50,1]] },
    // 23
    { hint: "Suppose C7–D7 gets a line.\nNow the line from the circle at D7 is done with 1 turns, not 2. So C7–D7 gets a cross.",
      set: [[44,2]] },
    // 24
    { hint: "Suppose C7–C8 gets a line.\nNow the line from the circle at A8 joins two different numbers. So C7–C8 gets a cross.",
      set: [[106,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 27
    { hint: "Suppose D7–D8 gets a line.\nNow the line from the circle at D7 is done with 1 turns, not 2. So D7–D8 gets a cross.",
      set: [[107,2]] },
    // 28
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[99,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 30
    { hint: "Suppose C6–D6 gets a line.\nNow the line from the circle at D7 turns more than 2 times. So C6–D6 gets a cross.",
      set: [[37,2]] },
    // 31
    { hint: "Suppose H7–H8 gets a line.\nNow the line from the circle at H7 joins two different numbers. So H7–H8 gets a cross.",
      set: [[111,2]] },
    // 32
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[103,1]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[95,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[55,1]] },
    // 35
    { hint: "Suppose F7–F8 gets a cross.\nThen E8–F8 and F8–G8 get a line: every cell is used, and the cell at F8 has only these two sides open.\nNow the line from the circle at B8 is done with 0 turns, not 1. So F7–F8 gets a line.",
      set: [[109,1]] },
    // 36
    { hint: "Suppose F7–G7 gets a line.\nNow the line from the circle at G6 turns more than 1 times. So F7–G7 gets a cross.",
      set: [[47,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[54,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[108,2]] },
    // 41
    { hint: "Suppose E7–F7 gets a line.\nNow the line from the circle at E7 turns more than 1 times. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[100,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[39,2],[93,2]] },
    // 45
    { hint: "Suppose D6–E6 gets a line.\nNow the line from the circle at D7 joins two different numbers. So D6–E6 gets a cross.",
      set: [[38,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 48
    { hint: "Suppose D5–E5 gets a line.\nNow the line from the circle at D7 joins two different numbers. So D5–E5 gets a cross.",
      set: [[31,2]] },
    // 49
    { hint: "Suppose D4–D5 gets a line.\nNow the line from the circle at D7 is done with 0 turns, not 2. So D4–D5 gets a cross.",
      set: [[83,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 51
    { hint: "Suppose E4–E5 gets a line.\nNow the line from the circle at E7 is done with 0 turns, not 1. So E4–E5 gets a cross.",
      set: [[84,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 53
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2],[85,2]] },
    // 54
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the circle at D7 turns more than 2 times. So C5–C6 gets a cross.",
      set: [[90,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 56
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[89,2]] },
    // 57
    { hint: "Suppose B5–C5 gets a cross.\nThen B4–B5 and A5–B5 get a line: every cell is used, and the cell at B5 has only these two sides open.\nNow the line from the circle at A6 turns more than 1 times. So B5–C5 gets a line.",
      set: [[29,1]] },
    // 58
    { hint: "This cell already has two lines.",
      set: [[82,2]] },
    // 59
    { hint: "Suppose A5–B5 gets a line.\nNow the line from the circle at A6 turns more than 1 times. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 62
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2],[22,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 64
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[23,1],[74,1]] },
    // 65
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[75,2]] },
    // 66
    { hint: "Suppose A3–B3 gets a line.\nNow the line from the circle at B3 is done with 1 turns, not 3. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 68
    { hint: "This cell already has two lines.",
      set: [[7,2]] },
    // 69
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at B3 is done with 2 turns, not 3. So B3–C3 gets a cross.",
      set: [[15,2]] },
    // 70
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 71
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at B3 is done with 2 turns, not 3. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 73
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2],[58,2]] },
    // 74
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 76
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the circle at B3 is done with 2 turns, not 3. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 78
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 79
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[17,1],[67,1]] },
    // 80
    { hint: "This cell already has two lines.",
      set: [[10,2]] },
    // 81
    { hint: "Suppose E2–E3 gets a line.\nNow the line from the circle at E1 is done with 2 turns, not 4. So E2–E3 gets a cross.",
      set: [[68,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 83
    { hint: "Suppose F1–F2 gets a line.\nNow the line from the circle at E1 is done with 2 turns, not 4. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 84
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[5,1]] },
    // 85
    { hint: "This cell already has two lines.",
      set: [[62,2]] },
    // 86
    { hint: "Suppose F2–G2 gets a cross.\nThen G2–G3 and G2–H2 get a line: every cell is used, and the cell at G2 has only these two sides open.\nNow the line from the circle at F1 turns more than 2 times. So F2–G2 gets a line.",
      set: [[12,1]] },
    // 87
    { hint: "This cell already has two lines.",
      set: [[69,2]] },
    // 88
    { hint: "Suppose G2–H2 gets a line.\nNow the line from the circle at E1 is done with 3 turns, not 4. So G2–H2 gets a cross.",
      set: [[13,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 91
    { hint: "Suppose G3–H3 gets a line.\nNow the line from the circle at E1 turns more than 4 times. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 93
    { hint: "Suppose H4–H5 gets a line.\nNow the line from the circle at F1 is done with 1 turns, not 2. So H4–H5 gets a cross.",
      set: [[87,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 95
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[34,1]] },
    // 96
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[86,2]] },
    // 97
    { hint: "Suppose G3–G4 gets a line.\nNow the line from the circle at E1 turns more than 4 times. So G3–G4 gets a cross.",
      set: [[78,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 100
    { hint: "Suppose F3–F4 gets a line.\nNow the line from the circle at E1 turns more than 4 times. So F3–F4 gets a cross.",
      set: [[77,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 102
    { hint: "This cell already has two lines.",
      set: [[76,2]] },
    // 103
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
