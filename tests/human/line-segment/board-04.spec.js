// Line Segment, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo3LCJnIjoiMDAwMTIwMDEwMDIwMjAwMDIyMDIwMDAyMDAyMDAwMjAyMjIwMDIwMjAwMTAwMjAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover A1 runs across.",
      set: [[0,1]] },
    // 2
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 3
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 4
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 5
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover E1 runs down.",
      set: [[4,2]] },
    // 6
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover F1 runs down.",
      set: [[5,2]] },
    // 7
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover G1 runs down.",
      set: [[6,2]] },
    // 8
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover A2 runs across.",
      set: [[7,1]] },
    // 9
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover B2 runs across.",
      set: [[8,1]] },
    // 10
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover C2 runs across.",
      set: [[9,1]] },
    // 11
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover D2 runs down.",
      set: [[10,2]] },
    // 12
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover E2 runs down.",
      set: [[11,2]] },
    // 13
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover F2 runs down.",
      set: [[12,2]] },
    // 14
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover G2 runs down.",
      set: [[13,2]] },
    // 15
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover A3 runs down.",
      set: [[14,2]] },
    // 16
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover B3 runs down.",
      set: [[15,2]] },
    // 17
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover C3 runs down.",
      set: [[16,2]] },
    // 18
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover D3 runs down.",
      set: [[17,2]] },
    // 19
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover E3 runs down.",
      set: [[18,2]] },
    // 20
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover F3 runs down.",
      set: [[19,2]] },
    // 21
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover G3 runs down.",
      set: [[20,2]] },
    // 22
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover A4 runs down.",
      set: [[21,2]] },
    // 23
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover B4 runs down.",
      set: [[22,2]] },
    // 24
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover C4 runs down.",
      set: [[23,2]] },
    // 25
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover D4 runs down.",
      set: [[24,2]] },
    // 26
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover E4 runs down.",
      set: [[25,2]] },
    // 27
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover F4 runs down.",
      set: [[26,2]] },
    // 28
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover G4 runs down.",
      set: [[27,2]] },
    // 29
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover A5 runs down.",
      set: [[28,2]] },
    // 30
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover B5 runs down.",
      set: [[29,2]] },
    // 31
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover C5 runs down.",
      set: [[30,2]] },
    // 32
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover D5 runs down.",
      set: [[31,2]] },
    // 33
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover E5 runs down.",
      set: [[32,2]] },
    // 34
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover F5 runs down.",
      set: [[33,2]] },
    // 35
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover G5 runs down.",
      set: [[34,2]] },
    // 36
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover A6 runs down.",
      set: [[35,2]] },
    // 37
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover B6 runs down.",
      set: [[36,2]] },
    // 38
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover C6 runs down.",
      set: [[37,2]] },
    // 39
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover D6 runs down.",
      set: [[38,2]] },
    // 40
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover E6 runs down.",
      set: [[39,2]] },
    // 41
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover F6 runs down.",
      set: [[40,2]] },
    // 42
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover G6 runs down.",
      set: [[41,2]] },
    // 43
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover A7 runs across.",
      set: [[42,1]] },
    // 44
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover B7 runs across.",
      set: [[43,1]] },
    // 45
    { hint: "Only one segment can cover A7: A7–C7, across.\nSo every segment that can still cover C7 runs across.",
      set: [[44,1]] },
    // 46
    { hint: "Every segment that can still cover D7 runs down.",
      set: [[45,2]] },
    // 47
    { hint: "Every segment that can still cover E7 runs down.",
      set: [[46,2]] },
    // 48
    { hint: "Every segment that can still cover F7 runs down.",
      set: [[47,2]] },
    // 49
    { hint: "Every segment that can still cover G7 runs down.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
