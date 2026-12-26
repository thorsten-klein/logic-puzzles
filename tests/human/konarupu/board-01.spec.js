// Konarupu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjQsImciOiIuLi4wLjQzLi4uLi4uMC4zIn19',
  steps: [
    // 1
    { hint: "Suppose D1–E1 gets a line.\nThen E1–E2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 4 has too many turns at its corners. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 3
    { hint: "Suppose C1–D1 gets a line.\nThen D1–D2 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 4 has too many turns at its corners. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 5
    { hint: "Suppose D2–E2 gets a line.\nThen E2–E3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 4 has too many turns at its corners. So D2–E2 gets a cross.",
      set: [[7,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 7
    { hint: "Suppose C2–D2 gets a line.\nThen D2–D3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 4 has too many turns at its corners. So C2–D2 gets a cross.",
      set: [[6,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 9
    { hint: "Suppose B2–C2 gets a cross.\nNow the 4 in row 2, column 2 can not get enough turns at its corners. So B2–C2 gets a line.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose D3–D4 gets a cross.\nNow the 3 in row 2, column 3 can not get enough turns at its corners. So D3–D4 gets a line.",
      set: [[33,1]] },
    // 11
    { hint: "Suppose A2–B2 gets a line.\nThen B1–B2 and B2–B3 get a cross: the cell at B2 already has two lines. No more lines can touch it.\nNow the 4 in row 2, column 2 can not get enough turns at its corners. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose C4–D4 gets a line.\nThen D4–D5 and D4–E4 get a cross: the cell at D4 already has two lines. No more lines can touch it.\nNow the 3 in row 4, column 4 can not get enough turns at its corners. So C4–D4 gets a cross.",
      set: [[14,2]] },
    // 13
    { hint: "Suppose D4–E4 gets a cross.\nNow the 3 in row 4, column 4 can not get enough turns at its corners. So D4–E4 gets a line.",
      set: [[15,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 15
    { hint: "Suppose D5–E5 gets a cross.\nNow the 3 in row 4, column 4 can not get enough turns at its corners. So D5–E5 gets a line.",
      set: [[19,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 21
    { hint: "Suppose C4–C5 gets a line.\nNow the 0 in row 4, column 2 has too many turns at its corners. So C4–C5 gets a cross.",
      set: [[37,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 23
    { hint: "Suppose B4–B5 gets a line.\nNow the 0 in row 4, column 2 has too many turns at its corners. So B4–B5 gets a cross.",
      set: [[36,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 26
    { hint: "Suppose B3–C3 gets a line.\nThen C2–C3 and C3–C4 get a cross: the cell at C3 already has two lines. No more lines can touch it.\nNow the 4 in row 2, column 2 can not get enough turns at its corners. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose A3–B3 gets a cross.\nNow the 4 in row 2, column 2 can not get enough turns at its corners. So A3–B3 gets a line.",
      set: [[8,1]] },
    // 28
    { hint: "Suppose B4–C4 gets a line.\nThen C3–C4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 4, column 2 has too many turns at its corners. So B4–C4 gets a cross.",
      set: [[13,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 33
    { hint: "Suppose A4–B4 gets a line.\nThen B3–B4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 4, column 2 has too many turns at its corners. So A4–B4 gets a cross.",
      set: [[12,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
