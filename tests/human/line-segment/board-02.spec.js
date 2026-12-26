// Line Segment, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo1LCJnIjoiMDAxMjAwMDAwMDAwMjAwMDAwMDAyMTExMSJ9fQ',
  steps: [
    // 1
    { hint: "Only one segment can cover C1: A1–C1, across.\nSo every segment that can still cover A1 runs across.",
      set: [[0,1]] },
    // 2
    { hint: "Only one segment can cover A1: A1–C1, across.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 3
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 4
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover D1 runs down.",
      set: [[3,2]] },
    // 5
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover E1 runs down.",
      set: [[4,2]] },
    // 6
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover A2 runs down.",
      set: [[5,2]] },
    // 7
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover B2 runs down.",
      set: [[6,2]] },
    // 8
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover A3 runs down.",
      set: [[10,2]] },
    // 9
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover B3 runs down.",
      set: [[11,2]] },
    // 10
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover C3 runs down.",
      set: [[12,2]] },
    // 11
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover E3 runs down.",
      set: [[14,2]] },
    // 12
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover A4 runs down.",
      set: [[15,2]] },
    // 13
    { hint: "Only one segment can cover B2: B2–B4, down.\nSo every segment that can still cover B4 runs down.",
      set: [[16,2]] },
    // 14
    { hint: "Only one segment can cover C3: C2–C4, down.\nSo every segment that can still cover C2 runs down.",
      set: [[7,2]] },
    // 15
    { hint: "Only one segment can cover C2: C2–C4, down.\nSo every segment that can still cover D2 runs down.",
      set: [[8,2]] },
    // 16
    { hint: "Only one segment can cover C2: C2–C4, down.\nSo every segment that can still cover E2 runs down.",
      set: [[9,2]] },
    // 17
    { hint: "Only one segment can cover C2: C2–C4, down.\nSo every segment that can still cover D3 runs down.",
      set: [[13,2]] },
    // 18
    { hint: "Only one segment can cover C2: C2–C4, down.\nSo every segment that can still cover C4 runs down.",
      set: [[17,2]] },
    // 19
    { hint: "Every segment that can still cover D4 runs down.",
      set: [[18,2]] },
    // 20
    { hint: "Every segment that can still cover E4 runs down.",
      set: [[19,2]] },
    // 21
    { hint: "Every segment that can still cover A5 runs down.",
      set: [[20,2]] },
    // 22
    { hint: "Every segment that can still cover B5 runs across.",
      set: [[21,1]] },
    // 23
    { hint: "Every segment that can still cover C5 runs across.",
      set: [[22,1]] },
    // 24
    { hint: "Every segment that can still cover D5 runs across.",
      set: [[23,1]] },
    // 25
    { hint: "Every segment that can still cover E5 runs across.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
