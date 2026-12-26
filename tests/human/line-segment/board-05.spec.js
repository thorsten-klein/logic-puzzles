// Line Segment, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo4LCJnIjoiMzAxMDAwMjAyMDAwMTAyMDAwMDMwMDAyMDAwMDIwMDAyMDIwMDAyMDAwMjAwMTIwMDAwMDAwMjAyMTEwMDAxMSJ9fQ',
  steps: [
    // 1
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover A1 runs diagonal (\\).",
      set: [[0,3]] },
    // 2
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 3
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover G1 runs down.",
      set: [[6,2]] },
    // 4
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover H1 runs down.",
      set: [[7,2]] },
    // 5
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover A2 runs down.",
      set: [[8,2]] },
    // 6
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover E2 runs across.",
      set: [[12,1]] },
    // 7
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover G2 runs down.",
      set: [[14,2]] },
    // 8
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover H3 runs down.",
      set: [[23,2]] },
    // 9
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover E4 runs down.",
      set: [[28,2]] },
    // 10
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover A5 runs down.",
      set: [[32,2]] },
    // 11
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover C5 runs down.",
      set: [[34,2]] },
    // 12
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover G5 runs down.",
      set: [[38,2]] },
    // 13
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover C6 runs down.",
      set: [[42,2]] },
    // 14
    { hint: "Only one segment can cover F6: D6–F6, across.\nSo every segment that can still cover D6 runs across.",
      set: [[43,1]] },
    // 15
    { hint: "Only one segment can cover D6: D6–F6, across.\nSo every segment that can still cover E6 runs across.",
      set: [[44,1]] },
    // 16
    { hint: "Only one segment can cover E4: E3–E5, down.\nSo every segment that can still cover E3 runs down.",
      set: [[20,2]] },
    // 17
    { hint: "Only one segment can cover E3: E3–E5, down.\nSo every segment that can still cover D5 runs diagonal (\\).",
      set: [[35,3]] },
    // 18
    { hint: "Only one segment can cover E3: E3–E5, down.\nSo every segment that can still cover E5 runs down.",
      set: [[36,2]] },
    // 19
    { hint: "Only one segment can cover D5: B3–D5, diagonal (\\).\nSo every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 20
    { hint: "Only one segment can cover D5: B3–D5, diagonal (\\).\nSo every segment that can still cover A3 runs down.",
      set: [[16,2]] },
    // 21
    { hint: "Only one segment can cover D5: B3–D5, diagonal (\\).\nSo every segment that can still cover B3 runs diagonal (\\).",
      set: [[17,3]] },
    // 22
    { hint: "Only one segment can cover B3: B3–D5, diagonal (\\).\nSo every segment that can still cover D3 runs diagonal (\\).",
      set: [[19,3]] },
    // 23
    { hint: "Only one segment can cover B3: B3–D5, diagonal (\\).\nSo every segment that can still cover A4 runs down.",
      set: [[24,2]] },
    // 24
    { hint: "Only one segment can cover B3: B3–D5, diagonal (\\).\nSo every segment that can still cover C4 runs diagonal (\\).",
      set: [[26,3]] },
    // 25
    { hint: "Only one segment can cover D3: B1–D3, diagonal (\\).\nSo every segment that can still cover B1 runs diagonal (\\).",
      set: [[1,3]] },
    // 26
    { hint: "Only one segment can cover B1: B1–D3, diagonal (\\).\nSo every segment that can still cover B2 runs diagonal (\\).",
      set: [[9,3]] },
    // 27
    { hint: "Only one segment can cover B1: B1–D3, diagonal (\\).\nSo every segment that can still cover C2 runs diagonal (\\).",
      set: [[10,3]] },
    // 28
    { hint: "Only one segment can cover E2: D2–F2, across.\nSo every segment that can still cover E1 runs across.",
      set: [[4,1]] },
    // 29
    { hint: "Only one segment can cover E2: D2–F2, across.\nSo every segment that can still cover F1 runs across.",
      set: [[5,1]] },
    // 30
    { hint: "Only one segment can cover E2: D2–F2, across.\nSo every segment that can still cover D2 runs across.",
      set: [[11,1]] },
    // 31
    { hint: "Only one segment can cover D2: D2–F2, across.\nSo every segment that can still cover F2 runs across.",
      set: [[13,1]] },
    // 32
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover C3 runs diagonal (\\).",
      set: [[18,3]] },
    // 33
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover B4 runs down.",
      set: [[25,2]] },
    // 34
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover D4 runs diagonal (\\).",
      set: [[27,3]] },
    // 35
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover B5 runs down.",
      set: [[33,2]] },
    // 36
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover F5 runs down.",
      set: [[37,2]] },
    // 37
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover A6 runs down.",
      set: [[40,2]] },
    // 38
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover B6 runs down.",
      set: [[41,2]] },
    // 39
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover F6 runs across.",
      set: [[45,1]] },
    // 40
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover G6 runs down.",
      set: [[46,2]] },
    // 41
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover H6 runs down.",
      set: [[47,2]] },
    // 42
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover A7 runs down.",
      set: [[48,2]] },
    // 43
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover B7 runs down.",
      set: [[49,2]] },
    // 44
    { hint: "Only one segment can cover C5: C5–C7, down.\nSo every segment that can still cover C7 runs down.",
      set: [[50,2]] },
    // 45
    { hint: "Only one segment can cover F5: F3–F5, down.\nSo every segment that can still cover H2 runs down.",
      set: [[15,2]] },
    // 46
    { hint: "Only one segment can cover F5: F3–F5, down.\nSo every segment that can still cover F3 runs down.",
      set: [[21,2]] },
    // 47
    { hint: "Only one segment can cover F3: F3–F5, down.\nSo every segment that can still cover G3 runs down.",
      set: [[22,2]] },
    // 48
    { hint: "Only one segment can cover F3: F3–F5, down.\nSo every segment that can still cover F4 runs down.",
      set: [[29,2]] },
    // 49
    { hint: "Every segment that can still cover G4 runs down.",
      set: [[30,2]] },
    // 50
    { hint: "Every segment that can still cover H4 runs down.",
      set: [[31,2]] },
    // 51
    { hint: "Every segment that can still cover H5 runs down.",
      set: [[39,2]] },
    // 52
    { hint: "Every segment that can still cover D7 runs across.",
      set: [[51,1]] },
    // 53
    { hint: "Every segment that can still cover E7 runs across.",
      set: [[52,1]] },
    // 54
    { hint: "Every segment that can still cover F7 runs across.",
      set: [[53,1]] },
    // 55
    { hint: "Every segment that can still cover G7 runs down.",
      set: [[54,2]] },
    // 56
    { hint: "Every segment that can still cover H7 runs down.",
      set: [[55,2]] },
    // 57
    { hint: "Every segment that can still cover A8 runs down.",
      set: [[56,2]] },
    // 58
    { hint: "Every segment that can still cover B8 runs across.",
      set: [[57,1]] },
    // 59
    { hint: "Every segment that can still cover C8 runs across.",
      set: [[58,1]] },
    // 60
    { hint: "Every segment that can still cover D8 runs across.",
      set: [[59,1]] },
    // 61
    { hint: "Every segment that can still cover E8 runs across.",
      set: [[60,1]] },
    // 62
    { hint: "Every segment that can still cover F8 runs across.",
      set: [[61,1]] },
    // 63
    { hint: "Every segment that can still cover G8 runs across.",
      set: [[62,1]] },
    // 64
    { hint: "Every segment that can still cover H8 runs across.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
