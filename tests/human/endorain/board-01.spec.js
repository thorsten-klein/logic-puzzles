// Endorain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjQsImciOiIwMDAwMDIwMTA0MDAwMjAxMDQwMjAyMDIwNDAzMDMwMyIsImMiOiIxLC0xLDMsMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B1–B2 is a line.\nThen A1–B1, B1–C1, A2–B2 and B2–C2 are crosses, since lines are straight; they never turn.\nThen A1–A2 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–B2 must be a cross.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose B1–C1 is a cross.\nThen A1–B1 is a line, since every cell is on a line.\nThen A1–A2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a line.",
      set: [[2,1]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[5,2]] },
    // 4
    { hint: "Suppose A1–B1 is a cross.\nThen A1–A2 is a line, since every cell is on a line.\nThen A2–B2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a line.",
      set: [[0,1]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose B2–B3 is a line.\nThen A2–B2, B2–C2, A3–B3 and B3–C3 are crosses, since lines are straight; they never turn.\nThen A2–A3 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a cross.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose B2–C2 is a cross.\nThen A2–B2 is a line, since every cell is on a line.\nThen A2–A3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–C2 must be a line.",
      set: [[9,1]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose A2–B2 is a cross.\nThen A2–A3 is a line, since every cell is on a line.\nThen A3–B3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a line.",
      set: [[7,1]] },
    // 10
    { hint: "Lines are straight; they never turn.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose A3–B3 is a cross.\nThen A3–A4 is a line, since every cell is on a line.\nThen A4–B4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a line.",
      set: [[14,1]] },
    // 12
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 13
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 14
    { hint: "Every cell is on a line.",
      set: [[21,1]] },
    // 15
    { hint: "Suppose C3–C4 is a line.\nThen B3–C3, C3–D3, B4–C4 and C4–D4 are crosses, since lines are straight; they never turn.\nThen D3–D4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–C4 must be a cross.",
      set: [[19,2]] },
    // 16
    { hint: "Suppose B4–C4 is a cross.\nThen C4–D4 is a line, since every cell is on a line.\nThen D3–D4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–C4 must be a line.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose D3–D4 is a line.\nThen C3–D3 and C4–D4 are crosses, since lines are straight; they never turn.\nThen B3–C3 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3–D4 must be a cross.",
      set: [[20,2]] },
    // 18
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
    // 19
    { hint: "Suppose B3–C3 is a cross.\nThen C3–D3 is a line, since every cell is on a line.\nThen D2–D3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–C3 must be a line.",
      set: [[16,1]] },
    // 20
    { hint: "Suppose C2–D2 is a line.\nThen D1–D2 and D2–D3 are crosses, since lines are straight; they never turn.\nThen C3–D3 and C1–D1 are lines, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a cross.",
      set: [[11,2]] },
    // 21
    { hint: "Suppose D2–D3 is a cross.\nThen D1–D2 and C3–D3 are lines, since every cell is on a line.\nThen C1–D1 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D3 must be a line.",
      set: [[13,1]] },
    // 22
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 23
    { hint: "Suppose C1–D1 is a cross.\nThen D1–D2 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
