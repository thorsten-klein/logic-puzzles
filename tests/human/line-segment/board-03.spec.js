// Line Segment, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo2LCJnIjoiMDAwMTIwMDAxMDIwMTExMDIwMjAxMDIwMDAwMDEyMDAwMDAyIn19',
  steps: [
    // 1
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A1 runs across.",
      set: [[0,1]] },
    // 2
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 3
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 4
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 5
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover E1 runs down.",
      set: [[4,2]] },
    // 6
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover F1 runs down.",
      set: [[5,2]] },
    // 7
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A2 runs across.",
      set: [[6,1]] },
    // 8
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover B2 runs across.",
      set: [[7,1]] },
    // 9
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover C2 runs across.",
      set: [[8,1]] },
    // 10
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover E2 runs down.",
      set: [[10,2]] },
    // 11
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover F2 runs down.",
      set: [[11,2]] },
    // 12
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A3 runs across.",
      set: [[12,1]] },
    // 13
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover B3 runs across.",
      set: [[13,1]] },
    // 14
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover C3 runs across.",
      set: [[14,1]] },
    // 15
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover E3 runs down.",
      set: [[16,2]] },
    // 16
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover F3 runs down.",
      set: [[17,2]] },
    // 17
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A4 runs down.",
      set: [[18,2]] },
    // 18
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover C4 runs across.",
      set: [[20,1]] },
    // 19
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover E4 runs down.",
      set: [[22,2]] },
    // 20
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover F4 runs down.",
      set: [[23,2]] },
    // 21
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A5 runs down.",
      set: [[24,2]] },
    // 22
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover E5 runs across.",
      set: [[28,1]] },
    // 23
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover F5 runs down.",
      set: [[29,2]] },
    // 24
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A6 runs down.",
      set: [[30,2]] },
    // 25
    { hint: "Only one segment can cover C4: B4–D4, across.\nSo every segment that can still cover D2 runs across.",
      set: [[9,1]] },
    // 26
    { hint: "Only one segment can cover C4: B4–D4, across.\nSo every segment that can still cover D3 runs across.",
      set: [[15,1]] },
    // 27
    { hint: "Only one segment can cover C4: B4–D4, across.\nSo every segment that can still cover B4 runs across.",
      set: [[19,1]] },
    // 28
    { hint: "Only one segment can cover B4: B4–D4, across.\nSo every segment that can still cover D4 runs across.",
      set: [[21,1]] },
    // 29
    { hint: "Every segment that can still cover B5 runs across.",
      set: [[25,1]] },
    // 30
    { hint: "Every segment that can still cover C5 runs across.",
      set: [[26,1]] },
    // 31
    { hint: "Every segment that can still cover D5 runs across.",
      set: [[27,1]] },
    // 32
    { hint: "Every segment that can still cover B6 runs across.",
      set: [[31,1]] },
    // 33
    { hint: "Every segment that can still cover C6 runs across.",
      set: [[32,1]] },
    // 34
    { hint: "Every segment that can still cover D6 runs across.",
      set: [[33,1]] },
    // 35
    { hint: "Every segment that can still cover E6 runs across.",
      set: [[34,1]] },
    // 36
    { hint: "Every segment that can still cover F6 runs down.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
