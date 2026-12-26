// Konarupu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjUsImciOiIwMTMzLi4yLi40LjIuMjQuLjEyMi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose E2–F2 gets a cross.\nNow the 4 in row 2, column 5 can not get enough turns at its corners. So E2–F2 gets a line.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose E3–F3 gets a cross.\nNow the 4 in row 2, column 5 can not get enough turns at its corners. So E3–F3 gets a line.",
      set: [[14,1]] },
    // 3
    { hint: "Suppose E4–F4 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So E4–F4 gets a line.",
      set: [[19,1]] },
    // 4
    { hint: "Suppose A1–B1 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 1 has too many turns at its corners. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose B1–C1 gets a line.\nThen B1–B2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 1 has too many turns at its corners. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 8
    { hint: "Suppose A2–B2 gets a line.\nThen A2–A3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 1 has too many turns at its corners. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 10
    { hint: "Suppose B2–C2 gets a line.\nThen B2–B3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 1 has too many turns at its corners. So B2–C2 gets a cross.",
      set: [[6,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 12
    { hint: "Suppose D2–E2 gets a line.\nThen E1–E2 and E2–E3 get a cross: the cell at E2 already has two lines. No more lines can touch it.\nNow the 3 in row 1, column 4 can not get enough turns at its corners. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose C2–D2 gets a cross.\nNow the 3 in row 1, column 3 can not get enough turns at its corners. So C2–D2 gets a line.",
      set: [[7,1]] },
    // 14
    { hint: "Suppose C1–D1 gets a line.\nThen C1–C2 gets a line: the line must go on, and this is its only way out.\nNow the 1 in row 1, column 2 has too many turns at its corners. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 17
    { hint: "Suppose D1–E1 gets a cross.\nNow the 3 in row 1, column 3 can not get enough turns at its corners. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 20
    { hint: "Suppose E1–E2 gets a line.\nNow the 3 in row 1, column 4 has too many turns at its corners. So E1–E2 gets a cross.",
      set: [[34,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[46,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 28
    { hint: "Suppose E4–E5 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So E4–E5 gets a line.",
      set: [[52,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 30
    { hint: "Suppose D5–E5 gets a line.\nNow the 2 in row 4, column 5 has too many turns at its corners. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 31
    { hint: "Suppose E5–F5 gets a line.\nNow the 2 in row 4, column 5 has too many turns at its corners. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 36
    { hint: "Suppose C3–D3 gets a line.\nThen D3–D4 gets a line: the line must go on, and this is its only way out.\nNow the 2 in row 3, column 4 has too many turns at its corners. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 38
    { hint: "Suppose C4–D4 gets a line.\nThen D4–D5 gets a line: the line must go on, and this is its only way out.\nNow the 2 in row 3, column 4 has too many turns at its corners. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 40
    { hint: "Suppose C5–D5 gets a cross.\nNow the 2 in row 4, column 4 can not get enough turns at its corners. So C5–D5 gets a line.",
      set: [[22,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 43
    { hint: "Suppose C4–C5 gets a line.\nNow the 1 in row 4, column 3 has too many turns at its corners. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 44
    { hint: "Suppose C5–C6 gets a line.\nNow the 1 in row 4, column 3 has too many turns at its corners. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 47
    { hint: "Suppose B4–C4 gets a line.\nThen C3–C4 gets a line: the line must go on, and this is its only way out.\nNow the 1 in row 4, column 3 has too many turns at its corners. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 50
    { hint: "Suppose B3–B4 gets a line.\nNow the 2 in row 2, column 2 has too many turns at its corners. So B3–B4 gets a cross.",
      set: [[43,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 53
    { hint: "Suppose A4–B4 gets a cross.\nNow the 2 in row 3, column 2 can not get enough turns at its corners. So A4–B4 gets a line.",
      set: [[15,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
