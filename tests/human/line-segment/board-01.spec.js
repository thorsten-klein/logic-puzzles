// Line Segment, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo0LCJnIjoiMDAwMjAwMDAxMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "Only one segment can cover D1: D1–D3, down.\nSo every segment that can still cover D1 runs down.",
      set: [[3,2]] },
    // 2
    { hint: "Only one segment can cover D1: D1–D3, down.\nSo every segment that can still cover D2 runs down.",
      set: [[7,2]] },
    // 3
    { hint: "Only one segment can cover D1: D1–D3, down.\nSo every segment that can still cover A3 runs across.",
      set: [[8,1]] },
    // 4
    { hint: "Only one segment can cover D1: D1–D3, down.\nSo every segment that can still cover D3 runs down.",
      set: [[11,2]] },
    // 5
    { hint: "Only one segment can cover A3: A3–C3, across.\nSo every segment that can still cover A1 runs across.",
      set: [[0,1]] },
    // 6
    { hint: "Only one segment can cover A1: A1–C1, across.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 7
    { hint: "Only one segment can cover A1: A1–C1, across.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 8
    { hint: "Only one segment can cover A3: A3–C3, across.\nSo every segment that can still cover A2 runs across.",
      set: [[4,1]] },
    // 9
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover B2 runs across.",
      set: [[5,1]] },
    // 10
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover C2 runs across.",
      set: [[6,1]] },
    // 11
    { hint: "Every segment that can still cover B3 runs across.",
      set: [[9,1]] },
    // 12
    { hint: "Every segment that can still cover C3 runs across.",
      set: [[10,1]] },
    // 13
    { hint: "Every segment that can still cover A4 runs across.",
      set: [[12,1]] },
    // 14
    { hint: "Every segment that can still cover B4 runs across.",
      set: [[13,1]] },
    // 15
    { hint: "Every segment that can still cover C4 runs across.",
      set: [[14,1]] },
    // 16
    { hint: "Every segment that can still cover D4 runs across.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
