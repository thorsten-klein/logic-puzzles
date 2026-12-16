// Endorain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjUsImciOiIwMDA0MDQwNjA3MDAwNDA0MDQwNzAwMDQwNDA0MDIwMTAxMDEwMTA1MDMwMzAzMDEwNSIsImMiOiIxLC0xLDAsMSwtMSwxLDEsMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D3–E3 is a line.\nThen D2–D3, D3–D4, E2–E3 and E3–E4 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3–E3 must be a cross.",
      set: [[24,2]] },
    // 2
    { hint: "Suppose E2–E3 is a cross.\nThen E3–E4 is a line, since every cell is on a line.\nThen D4–E4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a line.",
      set: [[17,1]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 4
    { hint: "Suppose E3–E4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3–E4 must be a line.",
      set: [[26,1]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 6
    { hint: "Suppose D1–E1 is a cross.\nThen E1–E2 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a line.",
      set: [[6,1]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[7,2]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose C1–D1 is a line.\nThen C1–C2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a cross.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose E4–E5 is a cross.\nThen D5–E5 is a line, since every cell is on a line.\nThen D4–D5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4–E5 must be a line.",
      set: [[35,1]] },
    // 11
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 12
    { hint: "Suppose A2–B2 is a line.\nThen A1–A2, A2–A3, B1–B2 and B2–B3 are crosses, since lines are straight; they never turn.\nThen A1–B1 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a cross.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose A2–A3 is a cross.\nThen A1–A2 is a line, since every cell is on a line.\nThen A1–B1 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a line.",
      set: [[10,1]] },
    // 14
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose A1–B1 is a line.\nThen A1–A2 and B1–B2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 16
    { hint: "Every cell is on a line.",
      set: [[1,1]] },
    // 17
    { hint: "Suppose A3–A4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
      set: [[19,1]] },
    // 18
    { hint: "Lines are straight; they never turn.",
      set: [[27,2]] },
    // 19
    { hint: "Suppose B1–C1 is a line.\nThen B1–B2 and C1–C2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a cross.",
      set: [[2,2]] },
    // 20
    { hint: "Every cell is on a line.",
      set: [[3,1]] },
    // 21
    { hint: "Every cell is on a line.",
      set: [[5,1]] },
    // 22
    { hint: "Lines are straight; they never turn.",
      set: [[11,2]] },
    // 23
    { hint: "Lines are straight; they never turn.",
      set: [[13,2]] },
    // 24
    { hint: "Every cell is on a line.",
      set: [[16,1]] },
    // 25
    { hint: "Lines are straight; they never turn.",
      set: [[22,2]] },
    // 26
    { hint: "Suppose B2–B3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a line.",
      set: [[12,1]] },
    // 27
    { hint: "Lines are straight; they never turn.",
      set: [[20,2]] },
    // 28
    { hint: "Suppose B3–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–B4 must be a line.",
      set: [[21,1]] },
    // 29
    { hint: "Lines are straight; they never turn.",
      set: [[29,2]] },
    // 30
    { hint: "Suppose D3–D4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3–D4 must be a line.",
      set: [[25,1]] },
    // 31
    { hint: "Lines are straight; they never turn.",
      set: [[31,2]] },
    // 32
    { hint: "Suppose C2–C3 is a cross.\nThen C3–C4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–C3 must be a line.",
      set: [[14,1]] },
    // 33
    { hint: "Suppose B4–B5 is a line.\nThen A5–B5 and B5–C5 are crosses, since lines are straight; they never turn.\nThen A4–A5 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–B5 must be a cross.",
      set: [[30,2]] },
    // 34
    { hint: "Suppose B5–C5 is a cross.\nThen A5–B5 is a line, since every cell is on a line.\nThen A4–A5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–C5 must be a line.",
      set: [[37,1]] },
    // 35
    { hint: "Lines are straight; they never turn.",
      set: [[32,2]] },
    // 36
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
    // 37
    { hint: "Suppose A4–A5 is a line.\nThen A5–B5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a cross.",
      set: [[28,2]] },
    // 38
    { hint: "Every cell is on a line.",
      set: [[36,1]] },
    // 39
    { hint: "Suppose D4–D5 is a line.\nThen C5–D5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4–D5 must be a cross.",
      set: [[34,2]] },
    // 40
    { hint: "Every cell is on a line.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
