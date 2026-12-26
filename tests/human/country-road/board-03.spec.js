// Country Road, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDQwNDA0MDQwNTA1MDUwNDA0MDAwMDAwMDAwMDA0MDQwMzAwMDAwMDAwMDQwNDAzMDIwMDAwMDAwNDA0MDIwMjAxMDEwNDA0MDQwMjAyMDEwNDA0MDQwNDA0MDQwNDA0MDQiLCJuIjoiNCwtMSwtMSwtMSw1LC0xIiwicHJlc2V0IjoiMDExMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 2
    { hint: "Suppose A7–B7 gets a line.\nThen A6–A7 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A7–B7 gets a cross.",
      set: [[36,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 4
    { hint: "Suppose A6–B6 gets a line.\nThen A5–A6 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A6–B6 gets a cross.",
      set: [[30,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 6
    { hint: "Suppose A5–B5 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 8
    { hint: "Suppose A4–B4 gets a line.\nThen A3–A4 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A4–B4 gets a cross.",
      set: [[18,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 10
    { hint: "Suppose A3–B3 gets a line.\nThen A2–A3 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A3–B3 gets a cross.",
      set: [[12,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 12
    { hint: "Suppose A2–B2 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the loop visits more than 5 cells of the region with the cell at A1. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 16
    { hint: "Suppose F6–G6 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So F6–G6 gets a cross.",
      set: [[35,2]] },
    // 17
    { hint: "Suppose B7–C7 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So B7–C7 gets a cross.",
      set: [[37,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 19
    { hint: "Suppose C7–D7 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So C7–D7 gets a cross.",
      set: [[38,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 21
    { hint: "Suppose D7–E7 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So D7–E7 gets a cross.",
      set: [[39,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 23
    { hint: "Suppose E7–F7 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So E7–F7 gets a cross.",
      set: [[40,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 25
    { hint: "Suppose F7–G7 gets a line.\nNow the loop visits more than 5 cells of the region with the cell at A1. So F7–G7 gets a cross.",
      set: [[41,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 30
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[23,1],[62,1]] },
    // 31
    { hint: "Suppose C2–D2 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So C2–D2 gets a cross.",
      set: [[8,2]] },
    // 32
    { hint: "Suppose D2–E2 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So D2–E2 gets a cross.",
      set: [[9,2]] },
    // 33
    { hint: "Suppose E2–F2 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So E2–F2 gets a cross.",
      set: [[10,2]] },
    // 34
    { hint: "Suppose F2–G2 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So F2–G2 gets a cross.",
      set: [[11,2]] },
    // 35
    { hint: "Suppose D3–E3 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So D3–E3 gets a cross.",
      set: [[15,2]] },
    // 36
    { hint: "Suppose E3–F3 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So E3–F3 gets a cross.",
      set: [[16,2]] },
    // 37
    { hint: "Suppose D2–D3 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So D2–D3 gets a cross.",
      set: [[52,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 40
    { hint: "Suppose E2–E3 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So E2–E3 gets a cross.",
      set: [[53,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 44
    { hint: "Suppose F2–F3 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So F2–F3 gets a cross.",
      set: [[54,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 51
    { hint: "Suppose E4–F4 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C2. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 53
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[7,2],[14,2],[21,2],[51,2],[59,2],[67,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 55
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[13,1],[58,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 57
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[19,2],[25,2],[31,2],[34,2],[75,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 61
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[20,1],[66,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 63
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[26,1],[72,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[73,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
