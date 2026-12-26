// Country Road, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDAwMDAwMDAwMTAxMDAwMDAxMDEwMTAyMDAwNDAzMDEwMjA0MDQwMzAyMDIiLCJuIjoiMiwtMSwtMSwtMSwzIn19',
  steps: [
    // 1
    { hint: "Suppose A1–B1 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 2 cells of the region with the cell at A1. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 3
    { hint: "Suppose B1–C1 gets a line.\nThen B1–B2 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 2 cells of the region with the cell at A1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 5
    { hint: "Suppose D1–E1 gets a line.\nThen E1–E2 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 2 cells of the region with the cell at A1. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 7
    { hint: "Suppose A2–B2 gets a line.\nThen A2–A3 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 2 cells of the region with the cell at A1. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 9
    { hint: "Suppose A5–B5 gets a cross.\nThen A4–A5 gets a cross: the loop can not pass through the cell at A5: it has only one open side.\nNow the loop can not visit 3 cells of the region with the cell at B4. So A5–B5 gets a line.",
      set: [[16,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 11
    { hint: "Suppose C1–D1 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at A1. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 14
    { hint: "Suppose B2–C2 gets a line.\nThen B2–B3 gets a line: the line must go on, and this is its only way out.\nNow the loop enters a region twice. So B2–C2 gets a cross.",
      set: [[5,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 16
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[6,1],[27,1]] },
    // 17
    { hint: "Suppose D2–E2 gets a line.\nThen E2–E3 gets a line: the line must go on, and this is its only way out.\nNow the loop enters a region twice. So D2–E2 gets a cross.",
      set: [[7,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 20
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[11,1],[34,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[33,2]] },
    // 22
    { hint: "Suppose C4–D4 gets a line.\nThen A3–B3, D4–E4, B3–B4, C3–C4 and D4–D5 get a cross: the loop already enters and leaves this region. It crosses no more of its border.\nNow the line can not go on from the cell at D4. So C4–D4 gets a cross.",
      set: [[14,2]] },
    // 23
    { hint: "Suppose D4–E4 gets a line.\nThen D4–D5 gets a line: the line must go on, and this is its only way out.\nNow the loop enters a region twice. So D4–E4 gets a cross.",
      set: [[15,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 28
    { hint: "Suppose B4–C4 gets a cross.\nThen C3–C4 and C4–C5 get a line: skipped cells may not touch across a region border, so the loop visits this cell.\nNow the loop closes too early. So B4–C4 gets a line.",
      set: [[13,1]] },
    // 29
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[17,2],[32,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[31,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
