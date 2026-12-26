// Country Road, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDgwODAwMDAwMDAwMDEwMTAxMDgwOTA5MDcwNzA3MDcwNzAxMDgwOTA4MDcwNzA3MDcwMjAyMDgwODA4MDcwNzAzMDIwMjAyMDgwODA4MDcwNzAzMDMwMjAyMDgwNjA3MDcwNzAzMDMwMjAyMDgwNjA1MDUwNDA0MDIwMjAyMDgwODA1MDUwNDAyMDIwMjAyMDgwODA1MDUwNDAyMDIwMjAyIiwibiI6Ii0xLC0xLC0xLC0xLC0xLDQsLTEsMywzLC0xIiwicHJlc2V0IjoiMDAxMDAwMTEwMTAwMDAwMDAxMjAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 4
    { hint: "Suppose A1–B1 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 6
    { hint: "Suppose A4–B4 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A4–B4 gets a cross.",
      set: [[24,2]] },
    // 7
    { hint: "Suppose A5–B5 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A5–B5 gets a cross.",
      set: [[32,2]] },
    // 8
    { hint: "Suppose B5–C5 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So B5–C5 gets a cross.",
      set: [[33,2]] },
    // 9
    { hint: "Suppose A8–B8 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A8–B8 gets a cross.",
      set: [[56,2]] },
    // 10
    { hint: "Suppose A9–B9 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A9–B9 gets a cross.",
      set: [[64,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 13
    { hint: "Suppose A2–A3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A2–A3 gets a cross.",
      set: [[81,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 15
    { hint: "Suppose A3–A4 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A3–A4 gets a cross.",
      set: [[90,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 19
    { hint: "Suppose B4–B5 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So B4–B5 gets a cross.",
      set: [[100,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 21
    { hint: "Suppose A6–A7 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So A6–A7 gets a cross.",
      set: [[117,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 24
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[41,1],[118,1]] },
    // 25
    { hint: "Suppose B8–B9 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at A1. So B8–B9 gets a cross.",
      set: [[136,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 27
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[66,1],[137,1]] },
    // 28
    { hint: "Suppose C7–D7 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C7. So C7–D7 gets a cross.",
      set: [[50,2]] },
    // 29
    { hint: "Suppose D7–D8 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C7. So D7–D8 gets a cross.",
      set: [[129,2]] },
    // 30
    { hint: "Suppose B1–C1 gets a line.\nThen B1–B2 gets a line: the line must go on, and this is its only way out.\nNow the loop enters a region twice. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 37
    { hint: "Suppose B8–C8 gets a line.\nThen C4–D4, C5–D5, C5–C6 and B7–B8 get a cross: the loop already enters and leaves this region. It crosses no more of its border.\nNow the line can not go on from the cell at B8. So B8–C8 gets a cross.",
      set: [[57,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[127,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[119,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 43
    { hint: "Suppose D8–D9 gets a line.\nNow the loop visits more than 4 cells of the region with the cell at C7. So D8–D9 gets a cross.",
      set: [[138,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 46
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[51,2],[120,2]] },
    // 47
    { hint: "Suppose C6–D6 gets a cross.\nThen D5–D6 and D6–E6 get a line: skipped cells may not touch across a region border, so the loop visits this cell.\nNow the loop visits more than 3 cells of the region with the cell at D2. So C6–D6 gets a line.",
      set: [[42,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 49
    { hint: "Suppose D2–E2 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D2–E2 gets a cross.",
      set: [[11,2]] },
    // 50
    { hint: "Suppose E2–F2 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So E2–F2 gets a cross.",
      set: [[12,2]] },
    // 51
    { hint: "Suppose F2–G2 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So F2–G2 gets a cross.",
      set: [[13,2]] },
    // 52
    { hint: "Suppose G2–H2 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So G2–H2 gets a cross.",
      set: [[14,2]] },
    // 53
    { hint: "Suppose D3–E3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D3–E3 gets a cross.",
      set: [[19,2]] },
    // 54
    { hint: "Suppose E3–F3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So E3–F3 gets a cross.",
      set: [[20,2]] },
    // 55
    { hint: "Suppose F3–G3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So F3–G3 gets a cross.",
      set: [[21,2]] },
    // 56
    { hint: "Suppose D4–E4 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D4–E4 gets a cross.",
      set: [[27,2]] },
    // 57
    { hint: "Suppose D5–E5 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D5–E5 gets a cross.",
      set: [[35,2]] },
    // 58
    { hint: "Suppose D2–D3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D2–D3 gets a cross.",
      set: [[84,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 62
    { hint: "Suppose E2–E3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So E2–E3 gets a cross.",
      set: [[85,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 66
    { hint: "Suppose F2–F3 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So F2–F3 gets a cross.",
      set: [[86,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 72
    { hint: "Suppose D4–D5 gets a line.\nNow the loop visits more than 3 cells of the region with the cell at D2. So D4–D5 gets a cross.",
      set: [[102,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 78
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[15,2],[22,2],[28,2],[36,2],[44,2],[88,2],[96,2],[121,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 82
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[23,1],[97,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 84
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[29,1],[104,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[113,2]] },
    // 86
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[38,2],[46,2],[53,2],[60,2],[68,2],[105,2],[123,2],[131,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[106,2]] },
    // 89
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
