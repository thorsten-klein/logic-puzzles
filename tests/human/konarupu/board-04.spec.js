// Konarupu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjYsImciOiIuLi4uNC4zLi4uNC4uNC4uMi4uLjMuMTAuMzIuMjIuLjAuLjIifX0',
  steps: [
    // 1
    { hint: "Suppose E1–E2 gets a cross.\nNow the 4 in row 1, column 5 can not get enough turns at its corners. So E1–E2 gets a line.",
      set: [[46,1]] },
    // 2
    { hint: "Suppose F1–F2 gets a cross.\nNow the 4 in row 1, column 5 can not get enough turns at its corners. So F1–F2 gets a line.",
      set: [[47,1]] },
    // 3
    { hint: "Suppose E2–E3 gets a line.\nThen D2–E2 and E2–F2 get a cross: the cell at E2 already has two lines. No more lines can touch it.\nNow the 4 in row 1, column 5 can not get enough turns at its corners. So E2–E3 gets a cross.",
      set: [[53,2]] },
    // 4
    { hint: "Suppose E3–E4 gets a cross.\nNow the 4 in row 2, column 5 can not get enough turns at its corners. So E3–E4 gets a line.",
      set: [[60,1]] },
    // 5
    { hint: "Suppose F2–F3 gets a line.\nThen E2–F2 and F2–G2 get a cross: the cell at F2 already has two lines. No more lines can touch it.\nNow the 4 in row 1, column 5 can not get enough turns at its corners. So F2–F3 gets a cross.",
      set: [[54,2]] },
    // 6
    { hint: "Suppose F3–F4 gets a cross.\nNow the 4 in row 2, column 5 can not get enough turns at its corners. So F3–F4 gets a line.",
      set: [[61,1]] },
    // 7
    { hint: "Suppose E4–F4 gets a line.\nNow the 1 in row 4, column 5 has too many turns at its corners. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 8
    { hint: "Suppose F4–G4 gets a line.\nNow the 0 in row 4, column 6 has too many turns at its corners. So F4–G4 gets a cross.",
      set: [[23,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 10
    { hint: "Suppose E5–F5 gets a line.\nNow the 0 in row 4, column 6 has too many turns at its corners. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 11
    { hint: "Suppose F5–G5 gets a line.\nNow the 0 in row 4, column 6 has too many turns at its corners. So F5–G5 gets a cross.",
      set: [[29,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 13
    { hint: "Suppose F6–G6 gets a cross.\nNow the 2 in row 5, column 6 can not get enough turns at its corners. So F6–G6 gets a line.",
      set: [[35,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[82,2]] },
    // 15
    { hint: "Suppose F7–G7 gets a line.\nThen G6–G7 gets a line: the line must go on, and this is its only way out.\nNow the 2 in row 6, column 6 has too many turns at its corners. So F7–G7 gets a cross.",
      set: [[41,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 25
    { hint: "Suppose D4–E4 gets a line.\nNow the 2 in row 3, column 5 has too many turns at its corners. So D4–E4 gets a cross.",
      set: [[21,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 27
    { hint: "Suppose D5–E5 gets a cross.\nNow the 1 in row 4, column 5 can not get enough turns at its corners. So D5–E5 gets a line.",
      set: [[27,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 29
    { hint: "Suppose D6–E6 gets a line.\nThen E6–E7 gets a line: the line must go on, and this is its only way out.\nNow the 2 in row 5, column 5 has too many turns at its corners. So D6–E6 gets a cross.",
      set: [[33,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 32
    { hint: "Suppose C7–D7 gets a line.\nThen D6–D7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 3 has too many turns at its corners. So C7–D7 gets a cross.",
      set: [[38,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 34
    { hint: "Suppose C6–D6 gets a line.\nThen D5–D6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 3 has too many turns at its corners. So C6–D6 gets a cross.",
      set: [[32,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 36
    { hint: "Suppose B7–C7 gets a line.\nThen C6–C7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 3 has too many turns at its corners. So B7–C7 gets a cross.",
      set: [[37,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 38
    { hint: "Suppose B6–C6 gets a line.\nThen C5–C6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 3 has too many turns at its corners. So B6–C6 gets a cross.",
      set: [[31,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 40
    { hint: "Suppose A6–B6 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So A6–B6 gets a line.",
      set: [[30,1]] },
    // 41
    { hint: "Suppose C4–C5 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So C4–C5 gets a line.",
      set: [[65,1]] },
    // 42
    { hint: "Suppose D4–D5 gets a cross.\nNow the 2 in row 5, column 3 can not get enough turns at its corners. So D4–D5 gets a line.",
      set: [[66,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 45
    { hint: "Suppose C4–D4 gets a line.\nNow the 3 in row 4, column 3 has too many turns at its corners. So C4–D4 gets a cross.",
      set: [[20,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 47
    { hint: "Suppose B4–C4 gets a cross.\nNow the 4 in row 3, column 2 can not get enough turns at its corners. So B4–C4 gets a line.",
      set: [[19,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[64,2]] },
    // 50
    { hint: "Suppose C2–C3 gets a cross.\nNow the 4 in row 3, column 2 can not get enough turns at its corners. So C2–C3 gets a line.",
      set: [[51,1]] },
    // 51
    { hint: "Suppose B3–B4 gets a cross.\nNow the 4 in row 3, column 2 can not get enough turns at its corners. So B3–B4 gets a line.",
      set: [[57,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 53
    { hint: "Suppose B5–B6 gets a cross.\nNow the 3 in row 5, column 2 can not get enough turns at its corners. So B5–B6 gets a line.",
      set: [[71,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 61
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 63
    { hint: "Suppose A2–B2 gets a cross.\nNow the 3 in row 2, column 1 can not get enough turns at its corners. So A2–B2 gets a line.",
      set: [[6,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 70
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 73
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[44,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[45,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
