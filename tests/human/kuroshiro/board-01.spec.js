// Kuroshiro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo1LCJtIjoiMDIwMDAwMDEwMDAwMDAwMTAwMDAwMjAwMCIsInByZXNldCI6IjAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at B1, and one side of this line is blocked.",
      set: [[21,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[1,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 5
    { hint: "From the circle at B1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[25,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 7
    { hint: "From the circle at B1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[30,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 9
    { hint: "The loop goes straight through the circle at C2.",
      set: [[27,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2],[6,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 12
    { hint: "The loop goes straight through the circle at A4.",
      set: [[35,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 15
    { hint: "The loop goes straight through the circle at B5.",
      set: [[17,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 17
    { hint: "Suppose B3–C3 gets a line.\nNow the loop can not go straight on at the cell at B3. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose C3–D3 gets a line.\nThen D3–E3 gets a line: from the circle at C2 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.\nNow the loop can not go straight on at the cell at E3. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 22
    { hint: "Suppose C4–D4 gets a line.\nThen D4–E4 gets a line: from the circle at C2 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.\nNow the loop can not go straight on at the cell at E4. So C4–D4 gets a cross.",
      set: [[14,2]] },
    // 23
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
