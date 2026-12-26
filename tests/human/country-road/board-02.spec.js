// Country Road, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDEwMTAxMDUwMDAyMDIwMjAyMDUwNTA1MDIwMjAyMDUwNTA0MDQwMzAzMDUwNTA0MDQwNTA1MDUwNTA1MDUwNTA1IiwibiI6Ii0xLC0xLDIsLTEsLTEsNCIsInByZXNldCI6IjAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 2
    { hint: "Suppose C2–D2 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose D2–E2 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose D3–E3 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 5
    { hint: "Suppose E3–F3 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 6
    { hint: "Suppose D2–D3 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 8
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[2,1],[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 10
    { hint: "Suppose E2–E3 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at C2. So E2–E3 gets a cross.",
      set: [[40,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 15
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[6,2],[12,2],[32,2],[38,2],[45,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 17
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[11,1],[44,1]] },
    // 18
    { hint: "Suppose E4–F4 gets a cross.\nThen E4–E5 and D4–E4 get a line: skipped cells may not touch across a region border, so the loop visits this cell.\nNow the loop enters a region twice. So E4–F4 gets a line.",
      set: [[19,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 20
    { hint: "Suppose E5–F5 gets a line.\nThen F5–F6 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 23
    { hint: "Suppose A6–B6 gets a line.\nThen A5–A6 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So A6–B6 gets a cross.",
      set: [[25,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 25
    { hint: "Suppose A5–B5 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 27
    { hint: "Suppose A4–B4 gets a line.\nThen A3–A4 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 29
    { hint: "Suppose B6–C6 gets a line.\nThen B5–B6 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So B6–C6 gets a cross.",
      set: [[26,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 31
    { hint: "Suppose D6–E6 gets a line.\nThen E5–E6 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 4 cells of the region with the cell at A2. So D6–E6 gets a cross.",
      set: [[28,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 33
    { hint: "Suppose B1–B2 gets a cross.\nThen B2–B3 and A2–B2 get a line: skipped cells may not touch across a region border, so the loop visits this cell.\nNow the loop enters a region twice. So B1–B2 gets a line.",
      set: [[31,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[0,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 36
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[5,1],[36,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 40
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[16,2],[21,2],[23,2],[52,2],[56,2],[57,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 44
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[22,1],[50,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
