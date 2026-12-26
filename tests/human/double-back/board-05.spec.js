// Double Back, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwMzAzMDQwNDA0MDQwMzAzMDMwMzAyMDQwMzAzMDIwMjAyMDIwMTAzMDIwMDAwMDIwMTAxMDEwMDAwMDIwMTAxMDEwMDAwMDAiLCJwcmVzZXQiOiIwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[34,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 7
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 9
    { hint: "Suppose D2–E2 gets a line.\nThen B3–C3, B4–C4, C4–D4, E4–F4, E5–F5, C2–C3, D2–D3, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C4. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 13
    { hint: "Suppose B3–C3 gets a line.\nThen B4–C4, C4–D4, E4–F4, E5–F5, C2–C3, D2–D3, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C4. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 14
    { hint: "Suppose B4–C4 gets a line.\nThen C4–D4, E4–F4, E5–F5, C2–C3, D2–D3, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can not cross a region border often enough. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 15
    { hint: "Suppose E4–F4 gets a line.\nThen C4–D4, E5–F5, C2–C3, D2–D3, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C4. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose C2–C3 gets a line.\nThen C4–D4, D2–D3, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C4. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[44,1]] },
    // 20
    { hint: "Suppose B2–C2 gets a cross.\nThen C1–C2 and C2–D2 get a line: the loop must pass through the cell at C2, and only these sides are open.\nNow the loop closes too early. So B2–C2 gets a line.",
      set: [[6,1]] },
    // 21
    { hint: "Suppose D2–D3 gets a line.\nThen C4–D4, D3–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the line can not go on from the cell at C4. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 26
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 41
    { hint: "Suppose D3–D4 gets a line.\nThen C4–D4, E3–E4 and C4–C5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the line can not go on from the cell at C4. So D3–D4 gets a cross.",
      set: [[45,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 44
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[52,1]] },
    // 45
    { hint: "The loop must visit this region twice, and only these border crossings are left.",
      set: [[17,1],[22,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
