// Choco Banana, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiLi4uLi4uLi4uMmQuLmQxZCIsInByZXNldCI6IjAwMDAwMDAwMDAyMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Next-door numbers 13 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[14,1]] },
    // 2
    { hint: "Next-door numbers 13 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[9,1]] },
    // 3
    { hint: "Next-door numbers 2 and 13 differ, so these cells are in different areas and have different colours.",
      set: [[13,2]] },
    // 4
    { hint: "Next-door numbers 1 and 13 differ, so these cells are in different areas and have different colours.",
      set: [[15,2]] },
    // 5
    { hint: "Suppose A2 is a shaded cell.\nNow the area of the 13 at C3 can not get enough cells. So A2 is a white cell.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nNow the area of the 13 at C3 can not get enough cells. So A3 is a white cell.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose B2 is a white cell.\nNow the area of the 2 at B3 can not get enough cells. So B2 is a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
