// Kuroshiro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDAwMjAwMDAwMDAwMDAwMDAwMDAwMTAwMDEwMDAwMDIwMDAwMDEwMDAwMDIwMDAwMCIsInByZXNldCI6IjEwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMTAwMDAyMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 2
    { hint: "The loop goes straight through the circle at D1, and one side of this line is blocked.",
      set: [[45,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[3,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 5
    { hint: "From the circle at D1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[53,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 7
    { hint: "From the circle at D1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[60,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[16,2]] },
    // 9
    { hint: "The loop goes straight through the circle at A4, and one side of this line is blocked.",
      set: [[18,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[56,1],[63,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 13
    { hint: "From the circle at A4 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[1,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 16
    { hint: "The loop goes straight through the circle at E4.",
      set: [[67,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[22,2]] },
    // 18
    { hint: "The loop goes straight through the circle at D5.",
      set: [[27,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[73,2]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[74,2]] },
    // 21
    { hint: "The loop goes straight through the circle at C6, and one side of this line is blocked.",
      set: [[32,2]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[72,1],[79,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2],[65,2]] },
    // 24
    { hint: "The loop goes straight through the circle at B7, and one side of this line is blocked.",
      set: [[78,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[37,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 28
    { hint: "From the circle at B7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
