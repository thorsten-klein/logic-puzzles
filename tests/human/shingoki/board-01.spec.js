// Shingoki, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjUsImMiOjUsImsiOiIuLi4uYi4uLi4uLncuLnd3Yi4uLi4uLi4uIiwibiI6IjAwMDA0MDAwMDAwMjAwMDI0MDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[24,1]] },
    // 2
    { hint: "Suppose D3–E3 gets a line.\nNow the loop can not go straight through the white circle at E3. So D3–E3 gets a cross.",
      set: [[11,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[34,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose C1–D1 gets a line.\nNow the lines from the circle at E1 are longer than 4. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 7
    { hint: "Suppose A4–B4 gets a line.\nNow the loop can not go straight through the white circle at A4. So A4–B4 gets a cross.",
      set: [[12,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[30,1],[35,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose A2–A3 gets a line.\nNow the lines from the circle at A4 are longer than 2. So A2–A3 gets a cross.",
      set: [[25,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 12
    { hint: "Suppose B3–C3 gets a cross.\nNow the loop can not go straight through the white circle at B3. So B3–C3 gets a line.",
      set: [[9,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[31,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[36,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 17
    { hint: "Suppose C3–D3 gets a line.\nNow the lines from the circle at B3 are longer than 2. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 19
    { hint: "Suppose C4–D4 gets a cross.\nNow the lines from the circle at B4 add up to 2, not 4. So C4–D4 gets a line.",
      set: [[14,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 22
    { hint: "Suppose D4–E4 gets a cross.\nNow the lines from the circle at B4 add up to 3, not 4. So D4–E4 gets a line.",
      set: [[15,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[38,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
