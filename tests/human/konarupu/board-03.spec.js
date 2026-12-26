// Konarupu, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjYsImciOiIuLi4uMC4wLjQuLi4uMi4uLjAyLjMuMS4xMy4yLjEwLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose A7–B7 gets a line.\nThen A6–A7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 1 has too many turns at its corners. So A7–B7 gets a cross.",
      set: [[36,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 3
    { hint: "Suppose A6–B6 gets a line.\nThen A5–A6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 1 has too many turns at its corners. So A6–B6 gets a cross.",
      set: [[30,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 5
    { hint: "Suppose B7–C7 gets a line.\nThen B6–B7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 1 has too many turns at its corners. So B7–C7 gets a cross.",
      set: [[37,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 7
    { hint: "Suppose B6–C6 gets a line.\nThen B5–B6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 1 has too many turns at its corners. So B6–C6 gets a cross.",
      set: [[31,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 9
    { hint: "Suppose C6–D6 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So C6–D6 gets a line.",
      set: [[32,1]] },
    // 10
    { hint: "Suppose B4–B5 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So B4–B5 gets a line.",
      set: [[64,1]] },
    // 11
    { hint: "Suppose A5–B5 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the 1 in row 5, column 1 has too many turns at its corners. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose A4–B4 gets a line.\nThen A3–A4 gets a line: the line must go on, and this is its only way out.\nNow the 2 in row 4, column 1 has too many turns at its corners. So A4–B4 gets a cross.",
      set: [[18,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 16
    { hint: "Suppose B4–C4 gets a cross.\nNow the 2 in row 4, column 1 can not get enough turns at its corners. So B4–C4 gets a line.",
      set: [[19,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 18
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[65,2]] },
    // 19
    { hint: "Suppose C5–C6 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So C5–C6 gets a line.",
      set: [[72,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 23
    { hint: "Suppose A3–B3 gets a line.\nThen A2–A3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 2, column 1 has too many turns at its corners. So A3–B3 gets a cross.",
      set: [[12,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 25
    { hint: "Suppose A2–B2 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 2, column 1 has too many turns at its corners. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 28
    { hint: "Suppose B3–C3 gets a line.\nThen B2–B3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 2, column 1 has too many turns at its corners. So B3–C3 gets a cross.",
      set: [[13,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 30
    { hint: "Suppose C3–D3 gets a cross.\nNow the 4 in row 2, column 3 can not get enough turns at its corners. So C3–D3 gets a line.",
      set: [[14,1]] },
    // 31
    { hint: "Suppose C3–C4 gets a line.\nNow the 2 in row 3, column 2 has too many turns at its corners. So C3–C4 gets a cross.",
      set: [[58,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 34
    { hint: "Suppose D5–E5 gets a cross.\nNow the 3 in row 4, column 3 can not get enough turns at its corners. So D5–E5 gets a line.",
      set: [[27,1]] },
    // 35
    { hint: "Suppose B2–C2 gets a line.\nThen B1–B2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 2, column 1 has too many turns at its corners. So B2–C2 gets a cross.",
      set: [[7,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 38
    { hint: "Suppose C2–D2 gets a cross.\nNow the 4 in row 2, column 3 can not get enough turns at its corners. So C2–D2 gets a line.",
      set: [[8,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[52,2]] },
    // 42
    { hint: "Suppose D1–D2 gets a cross.\nNow the 4 in row 2, column 3 can not get enough turns at its corners. So D1–D2 gets a line.",
      set: [[45,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 45
    { hint: "Suppose E1–E2 gets a line.\nNow the 0 in row 1, column 5 has too many turns at its corners. So E1–E2 gets a cross.",
      set: [[46,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 47
    { hint: "Suppose F1–F2 gets a line.\nNow the 0 in row 1, column 5 has too many turns at its corners. So F1–F2 gets a cross.",
      set: [[47,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 50
    { hint: "Suppose D3–D4 gets a cross.\nNow the 4 in row 2, column 3 can not get enough turns at its corners. So D3–D4 gets a line.",
      set: [[59,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[66,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[80,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 56
    { hint: "Suppose E4–E5 gets a line.\nNow the 2 in row 5, column 4 has too many turns at its corners. So E4–E5 gets a cross.",
      set: [[67,2]] },
    // 57
    { hint: "Suppose E5–E6 gets a line.\nNow the 2 in row 5, column 4 has too many turns at its corners. So E5–E6 gets a cross.",
      set: [[74,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 59
    { hint: "Suppose E2–F2 gets a line.\nThen E2–E3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 5 has too many turns at its corners. So E2–F2 gets a cross.",
      set: [[10,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 61
    { hint: "Suppose F2–G2 gets a line.\nThen F2–F3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 5 has too many turns at its corners. So F2–G2 gets a cross.",
      set: [[11,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 64
    { hint: "Suppose F3–G3 gets a line.\nNow the 0 in row 3, column 6 has too many turns at its corners. So F3–G3 gets a cross.",
      set: [[17,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 66
    { hint: "Suppose F4–G4 gets a line.\nNow the 0 in row 3, column 6 has too many turns at its corners. So F4–G4 gets a cross.",
      set: [[23,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 68
    { hint: "Suppose E3–F3 gets a line.\nThen F3–F4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 3, column 6 has too many turns at its corners. So E3–F3 gets a cross.",
      set: [[16,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 73
    { hint: "Suppose F5–F6 gets a cross.\nNow the 1 in row 4, column 5 can not get enough turns at its corners. So F5–F6 gets a line.",
      set: [[75,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 76
    { hint: "Suppose E6–F6 gets a line.\nNow the 1 in row 5, column 6 has too many turns at its corners. So E6–F6 gets a cross.",
      set: [[34,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 79
    { hint: "Suppose F6–G6 gets a line.\nNow the 1 in row 5, column 6 has too many turns at its corners. So F6–G6 gets a cross.",
      set: [[35,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
