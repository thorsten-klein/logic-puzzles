// Country Road, board 06 (size 7, Special rule: the loop may skip regions), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDkwOTA5MDAwMTAxMDEwOTA5MDkwMDAxMDEwMTA5MDkwOTAwMDIwMjAyMDkwOTA4MDAwYTBhMDMwOTA5MDgwNzBhMGEwMzA2MDYwNjA3MGEwYTAzMDUwNTA0MDQwNDAzMDMiLCJuIjoiLTEsMiwtMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwwIiwicyI6MSwicHJlc2V0IjoiMDIyMDAwMDIwMDAwMDIwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 3
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[3,1],[45,1]] },
    // 4
    { hint: "Suppose F1–G1 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at E1. So F1–G1 gets a cross.",
      set: [[5,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 6
    { hint: "Suppose E2–F2 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at E1. So E2–F2 gets a cross.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose F2–G2 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at E1. So F2–G2 gets a cross.",
      set: [[11,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 9
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[17,1],[62,1]] },
    // 10
    { hint: "Suppose E4–F4 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 11
    { hint: "Suppose D5–E5 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So D5–E5 gets a cross.",
      set: [[27,2]] },
    // 12
    { hint: "Suppose E5–F5 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 13
    { hint: "Suppose D6–E6 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So D6–E6 gets a cross.",
      set: [[33,2]] },
    // 14
    { hint: "Suppose E6–F6 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So E6–F6 gets a cross.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose F1–F2 gets a line.\nNow the loop visits more than 2 cells of the region with the cell at E1. So F1–F2 gets a cross.",
      set: [[47,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 19
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 21
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[15,2],[60,2],[61,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 23
    { hint: "Suppose E4–E5 gets a line.\nNow the loop visits more than 0 cells of the region with the cell at E4. So E4–E5 gets a cross.",
      set: [[67,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 27
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[39,1],[40,1]] },
    // 28
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[23,2],[29,2],[35,2],[82,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 35
    { hint: "Suppose C2–D2 gets a line.\nThen C3–D3, C4–D4 and D4–D5 get a cross: the loop already enters and leaves this region. It crosses no more of its border.\nNow the loop can not pass the cell at D4, but it has a skipped neighbour in another region. So C2–D2 gets a cross.",
      set: [[8,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 38
    { hint: "Suppose C3–D3 gets a line.\nThen C4–D4 and D4–D5 get a cross: the loop already enters and leaves this region. It crosses no more of its border.\nNow the loop can not pass the cell at D4, but it has a skipped neighbour in another region. So C3–D3 gets a cross.",
      set: [[14,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 41
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[20,1],[65,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 43
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[26,1],[73,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2],[72,2]] },
    // 45
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[80,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 48
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[70,2],[71,2],[78,2],[79,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
