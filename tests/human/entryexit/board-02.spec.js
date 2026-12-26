// EntryExit, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo2LCJnIjoiMDcwNzA3MDcwMDAwMDYwNDA0MDQwNDAwMDYwNTAzMDMwNDAwMDYwNTAyMDEwMTAwMDYwNTAyMDEwMTAxMDUwNTAyMDIwMjAxIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[5,2],[10,2],[15,2],[20,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 9
    { hint: "Suppose C1–D1 gets a cross.\nThen D1–D2 and D1–E1 get a line: the loop must pass through the cell at D1, and only these sides are open.\nNow the loop crosses a region border too often. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 10
    { hint: "Suppose C4–D4 gets a line.\nThen E4–F4, C5–D5, D3–D4, E3–E4, F4–F5, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F4. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 11
    { hint: "Suppose B5–C5 gets a line.\nThen B4–C4, C5–D5, B6–C6, C3–C4, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C4. So B5–C5 gets a cross.",
      set: [[21,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[55,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[56,1]] },
    // 15
    { hint: "Suppose C5–D5 gets a line.\nThen E4–F4, D3–D4, E3–E4, F4–F5, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F4. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 17
    { hint: "Suppose B1–B2 gets a line.\nThen D1–E1, C1–C2 and D1–D2 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at D1. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 21
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[11,2],[16,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 24
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[57,2],[58,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[51,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 27
    { hint: "Suppose E2–F2 gets a line.\nThen D3–E3, E3–F3, D1–D2, E1–E2, C2–C3, D2–D3 and E3–E4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E3. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 29
    { hint: "Suppose D1–D2 gets a line.\nThen D3–E3, E3–F3, E1–E2, C2–C3, D2–D3 and E3–E4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E3. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 33
    { hint: "Suppose E3–F3 gets a line.\nThen E4–F4 and F4–F5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F4. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 35
    { hint: "Suppose C2–C3 gets a line.\nThen D3–E3, D2–D3 and D3–D4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at D3. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 39
    { hint: "Suppose D3–D4 gets a line.\nThen E4–F4, E3–E4 and F4–F5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at F4. So D3–D4 gets a cross.",
      set: [[45,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[52,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
