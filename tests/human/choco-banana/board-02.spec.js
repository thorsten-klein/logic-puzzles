// Choco Banana, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi5qLmoyamozamouLi4uMWouai5qLi4uLiIsInByZXNldCI6IjAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Next-door numbers 19 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[5,1]] },
    // 2
    { hint: "Next-door numbers 2 and 19 differ, so these cells are in different areas and have different colours.",
      set: [[6,2]] },
    // 3
    { hint: "Next-door numbers 19 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[15,1]] },
    // 4
    { hint: "Next-door numbers 1 and 19 differ, so these cells are in different areas and have different colours.",
      set: [[20,2]] },
    // 5
    { hint: "Next-door numbers 1 and 19 differ, so these cells are in different areas and have different colours.",
      set: [[16,2]] },
    // 6
    { hint: "Suppose A1 is a white cell.\nNow the area of the 2 at A2 can not get enough cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 7
    { hint: "Suppose B1 is a shaded cell.\nNow the shaded area at A1 can not become a rectangle. So B1 is a white cell.",
      set: [[1,2]] },
    // 8
    { hint: "Suppose C1 is a shaded cell.\nNow the area of the 19 at C1 can not get enough cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose E1 is a shaded cell.\nNow the area of the 19 at E1 can not get enough cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose C2 is a shaded cell.\nNow the area of the 19 at C2 can not get enough cells. So C2 is a white cell.",
      set: [[7,2]] },
    // 11
    { hint: "Next-door numbers 19 and 3 differ, so these cells are in different areas and have different colours.",
      set: [[8,1]] },
    // 12
    { hint: "Next-door numbers 3 and 19 differ, so these cells are in different areas and have different colours.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose B3 is a shaded cell.\nNow the white area at A3 is closed, but it is a rectangle. So B3 is a white cell.",
      set: [[11,2]] },
    // 14
    { hint: "Suppose D3 is a white cell.\nNow the area of the 3 at D2 can not get enough cells. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 15
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded area at D2 can not become a rectangle. So C3 is a white cell.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded area at D2 can not become a rectangle. So E3 is a white cell.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose D4 is a shaded cell.\nNow the area of the 19 at D4 can not get enough cells. So D4 is a white cell.",
      set: [[18,2]] },
    // 18
    { hint: "Suppose D1 is a white cell.\nNow the area of the 3 at D2 can not get enough cells. So D1 is a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
