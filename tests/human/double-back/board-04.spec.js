// Double Back, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwNDA0MDQwNDA0MDQwMjAxMDEwMTAzMDQwMjAxMDAwMTAzMDQwMjAxMDAwMTAzMDMwMjAwMDAwMTAzMDMwMjAyMDAwMDAwMDMiLCJwcmVzZXQiOiIwMTAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[42,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 8
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 10
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[5,2],[10,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 13
    { hint: "Suppose B4–C4 gets a line.\nThen B3–C3, C3–D3, C4–D4, C5–D5, C2–C3, B4–B5, D5–D6 and E5–E6 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose C4–D4 gets a line.\nThen B3–C3, C3–D3, C5–D5, C2–C3, B4–B5, D5–D6 and E5–E6 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[50,1]] },
    // 16
    { hint: "Suppose C5–D5 gets a line.\nThen B3–C3, C3–D3, C2–C3, B4–B5, D5–D6 and E5–E6 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose B4–B5 gets a line.\nThen B3–C3, C3–D3, C2–C3, D5–D6 and E5–E6 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So B4–B5 gets a cross.",
      set: [[49,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 23
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 25
    { hint: "Suppose D5–D6 gets a line.\nThen C3–D3, C2–C3 and E5–E6 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[51,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 29
    { hint: "Suppose D2–E2 gets a line.\nThen E2–F2, D3–E3, E3–F3, D4–E4 and E1–E2 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can not cross a region border often enough. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 30
    { hint: "Suppose D3–E3 gets a line.\nThen E2–F2, E3–F3, D4–E4 and E1–E2 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 31
    { hint: "Suppose E3–F3 gets a line.\nThen E2–F2, D4–E4 and E1–E2 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[46,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 38
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[18,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
