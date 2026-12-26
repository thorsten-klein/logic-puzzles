// Shingoki, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjksImMiOjksImsiOiIuLi4uLmIuLi4uLi4ud3d3LncuLmIuYi4uYi4uLmIuLmIuLi4uLi53Yi4uLi5iLmIuLncuLi5idy53d2JiLi4uLi4uLmIuLi4uLi4uLi5iLi4iLCJuIjoiMDAwMDA0MDAwMDAwMDAzMjA4MDAzMDQwMDIwMDAwMDA1MDAwMDAwMDAwMDAwMjAwMDAwMDAwMzAwMDIwMjAwMDAwMDAwMDAwMDAwMDAwMzAwIn19',
  steps: [
    // 1
    { hint: "Suppose H2–I2 gets a line.\nNow the loop can not go straight through the white circle at I2. So H2–I2 gets a cross.",
      set: [[15,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[80,1],[89,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose I3–I4 gets a cross.\nNow the lines from the circle at I2 add up to 2, not 8. So I3–I4 gets a line.",
      set: [[98,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose I4–I5 gets a cross.\nNow the lines from the circle at I2 add up to 3, not 8. So I4–I5 gets a line.",
      set: [[107,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 8
    { hint: "Suppose I5–I6 gets a cross.\nNow the lines from the circle at I2 add up to 4, not 8. So I5–I6 gets a line.",
      set: [[116,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 10
    { hint: "Suppose I6–I7 gets a cross.\nNow the lines from the circle at I2 add up to 5, not 8. So I6–I7 gets a line.",
      set: [[125,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 12
    { hint: "Suppose I7–I8 gets a cross.\nNow the lines from the circle at I2 add up to 6, not 8. So I7–I8 gets a line.",
      set: [[134,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 14
    { hint: "Suppose I8–I9 gets a cross.\nNow the lines from the circle at I2 add up to 7, not 8. So I8–I9 gets a line.",
      set: [[143,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 17
    { hint: "Suppose G3–H3 gets a cross.\nThen H2–H3 and H3–H4 get a line: the loop must pass through the cell at H3, and only these sides are open.\nNow the loop can not turn at the black circle at H3. So G3–H3 gets a line.",
      set: [[22,1]] },
    // 18
    { hint: "Suppose F3–G3 gets a line.\nNow the lines from the circle at H3 are longer than 2. So F3–G3 gets a cross.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose A6–B6 gets a cross.\nThen A5–A6 and A6–A7 get a line: the loop must pass through the cell at A6, and only these sides are open.\nNow the loop can not turn at the black circle at A6. So A6–B6 gets a line.",
      set: [[40,1]] },
    // 20
    { hint: "Suppose B6–C6 gets a line.\nNow the lines from the circle at A6 are longer than 2. So B6–C6 gets a cross.",
      set: [[41,2]] },
    // 21
    { hint: "Suppose C6–D6 gets a cross.\nThen C5–C6 and C6–C7 get a line: the loop must pass through the cell at C6, and only these sides are open.\nNow the loop can not turn at the black circle at C6. So C6–D6 gets a line.",
      set: [[42,1]] },
    // 22
    { hint: "Suppose A7–B7 gets a cross.\nThen A6–A7 and A7–A8 get a line: the loop must pass through the cell at A7, and only these sides are open.\nNow the lines from the circle at A6 are longer than 2. So A7–B7 gets a line.",
      set: [[48,1]] },
    // 23
    { hint: "Suppose B7–C7 gets a cross.\nNow the loop can not go straight through the white circle at B7. So B7–C7 gets a line.",
      set: [[49,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[118,2],[127,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 26
    { hint: "Suppose C7–D7 gets a line.\nNow the lines from the circle at A7 are longer than 3. So C7–D7 gets a cross.",
      set: [[50,2]] },
    // 27
    { hint: "Suppose D7–E7 gets a line.\nNow the loop can not go straight through the white circle at D7. So D7–E7 gets a cross.",
      set: [[51,2]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[120,1],[129,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[111,2]] },
    // 30
    { hint: "Suppose E7–F7 gets a line.\nNow the loop can not go straight through the white circle at E7. So E7–F7 gets a cross.",
      set: [[52,2]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[121,1],[130,1]] },
    // 32
    { hint: "Suppose D4–D5 gets a line.\nNow the loop can not go straight through the white circle at D5. So D4–D5 gets a cross.",
      set: [[102,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[35,1]] },
    // 34
    { hint: "Suppose E5–F5 gets a line.\nNow the loop can not turn at the black circle at E5. So E5–F5 gets a cross.",
      set: [[36,2]] },
    // 35
    { hint: "Suppose E5–E6 gets a line.\nNow the lines from the circle at E7 are longer than 2. So E5–E6 gets a cross.",
      set: [[112,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 38
    { hint: "Suppose F6–G6 gets a cross.\nNow the loop can not go straight through the white circle at F6. So F6–G6 gets a line.",
      set: [[45,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[113,2],[122,2]] },
    // 40
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[131,1]] },
    // 41
    { hint: "Suppose G7–H7 gets a line.\nNow the loop can not turn at the black circle at G7. So G7–H7 gets a cross.",
      set: [[54,2]] },
    // 42
    { hint: "Suppose E8–E9 gets a line.\nNow the lines from the circle at E7 are longer than 2. So E8–E9 gets a cross.",
      set: [[139,2]] },
    // 43
    { hint: "Suppose F8–F9 gets a line.\nNow the loop can not turn at the black circle at F8. So F8–F9 gets a cross.",
      set: [[140,2]] },
    // 44
    { hint: "Suppose F1–F2 gets a cross.\nThen E1–F1 and F1–G1 get a line: the loop must pass through the cell at F1, and only these sides are open.\nNow the loop can not turn at the black circle at F1. So F1–F2 gets a line.",
      set: [[77,1]] },
    // 45
    { hint: "Suppose E2–F2 gets a line.\nNow the loop can not go straight through the white circle at F2. So E2–F2 gets a cross.",
      set: [[12,2]] },
    // 46
    { hint: "Suppose D2–E2 gets a line.\nNow the loop can not go straight through the white circle at E2. So D2–E2 gets a cross.",
      set: [[11,2]] },
    // 47
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[76,1],[85,1]] },
    // 48
    { hint: "Suppose F2–G2 gets a line.\nNow the loop can not go straight through the white circle at F2. So F2–G2 gets a cross.",
      set: [[13,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 50
    { hint: "Suppose G2–H2 gets a line.\nNow the loop can not go straight through the white circle at G2. So G2–H2 gets a cross.",
      set: [[14,2]] },
    // 51
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[78,1],[87,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 53
    { hint: "Suppose E3–F3 gets a line.\nNow the lines from the circle at E3 add up to 3, not 4. So E3–F3 gets a cross.",
      set: [[20,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 55
    { hint: "Suppose D3–E3 gets a cross.\nNow the loop can not turn at the black circle at E3. So D3–E3 gets a line.",
      set: [[19,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 57
    { hint: "Suppose C3–D3 gets a cross.\nNow the lines from the circle at E3 add up to 3, not 4. So C3–D3 gets a line.",
      set: [[18,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2],[93,2]] },
    // 59
    { hint: "Suppose B3–C3 gets a line.\nNow the loop can not turn at the black circle at C3. So B3–C3 gets a cross.",
      set: [[17,2]] },
    // 60
    { hint: "Suppose F4–F5 gets a line.\nNow the lines from the circle at F1 are longer than 4. So F4–F5 gets a cross.",
      set: [[104,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 62
    { hint: "Suppose D4–E4 gets a cross.\nThen E4–F4 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at F4 add up to 4, not 5. So D4–E4 gets a line.",
      set: [[27,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[101,2]] },
    // 67
    { hint: "Suppose B4–C4 gets a line.\nNow the loop can not turn at the black circle at C4. So B4–C4 gets a cross.",
      set: [[25,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 70
    { hint: "Suppose G4–H4 gets a cross.\nNow the lines from the circle at F4 add up to 4, not 5. So G4–H4 gets a line.",
      set: [[30,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 72
    { hint: "Suppose H1–H2 gets a line.\nThen H2–H3 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at H3 are longer than 2. So H1–H2 gets a cross.",
      set: [[79,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 80
    { hint: "Suppose G8–G9 gets a cross.\nThen F9–G9 and G9–H9 get a line: the loop must pass through the cell at G9, and only these sides are open.\nNow the loop can not turn at the black circle at G9. So G8–G9 gets a line.",
      set: [[141,1]] },
    // 81
    { hint: "Suppose G7–G8 gets a line.\nNow the lines from the circle at G7 are longer than 2. So G7–G8 gets a cross.",
      set: [[132,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[114,2]] },
    // 84
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[115,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[124,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[133,2]] },
    // 88
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[60,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[138,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 98
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 99
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[110,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[100,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2]] },
    // 104
    { hint: "Suppose A4–A5 gets a line.\nThen A5–A6 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at A6 are longer than 2. So A4–A5 gets a cross.",
      set: [[99,2]] },
    // 105
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
