// Endorain, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjUsImciOiIwNzAxMDEwMTAwMDcwMTAxMDAwMDAyMDEwMTAwMDYwMjAzMDYwNjA2MDMwMzA1MDYwNCIsImMiOiIxLC0xLC0xLDIsLTEsMCw1LDEifX0',
  steps: [
    // 1
    { hint: "Suppose C4–C5 is a line.\nThen B4–C4, C4–D4, B5–C5 and C5–D5 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–C5 must be a cross.",
      set: [[32,2]] },
    // 2
    { hint: "Suppose B5–C5 is a cross.\nThen C5–D5 is a line, since every cell is on a line.\nThen D4–D5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–C5 must be a line.",
      set: [[37,1]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 4
    { hint: "Suppose C5–D5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–D5 must be a line.",
      set: [[38,1]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[34,2]] },
    // 6
    { hint: "Suppose E4–E5 is a cross.\nThen D5–E5 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4–E5 must be a line.",
      set: [[35,1]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 9
    { hint: "Suppose E3–E4 is a line.\nThen D3–E3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3–E4 must be a cross.",
      set: [[26,2]] },
    // 10
    { hint: "Suppose A2–B2 is a line.\nThen A1–A2, A2–A3, B1–B2 and B2–B3 are crosses, since lines are straight; they never turn.\nThen A1–B1 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a cross.",
      set: [[9,2]] },
    // 11
    { hint: "Suppose A2–A3 is a cross.\nThen A1–A2 is a line, since every cell is on a line.\nThen A1–B1 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a line.",
      set: [[10,1]] },
    // 12
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose A1–B1 is a line.\nThen A1–A2 and B1–B2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 14
    { hint: "Every cell is on a line.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose D2–E2 is a line.\nThen D1–D2, D2–D3, E1–E2 and E2–E3 are crosses, since lines are straight; they never turn.\nThen D3–E3 and D1–E1 are lines, since every cell is on a line.\nThen D3–D4 is a cross, since lines are straight; they never turn.\nThen C4–D4 is a line, since every cell is on a line.\nThen C3–C4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–E2 must be a cross.",
      set: [[15,2]] },
    // 16
    { hint: "Suppose D1–E1 is a line.\nThen D1–D2 and E1–E2 are crosses, since lines are straight; they never turn.\nThen E2–E3 is a line, since every cell is on a line.\nThen D3–E3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a cross.",
      set: [[6,2]] },
    // 17
    { hint: "Every cell is on a line.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose C2–D2 is a line.\nThen C1–C2, C2–C3, D1–D2 and D2–D3 are crosses, since lines are straight; they never turn.\nThen C1–D1 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a cross.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose D2–D3 is a cross.\nThen D1–D2 is a line, since every cell is on a line.\nThen C1–D1 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D3 must be a line.",
      set: [[16,1]] },
    // 20
    { hint: "Lines are straight; they never turn.",
      set: [[22,2]] },
    // 21
    { hint: "Lines are straight; they never turn.",
      set: [[24,2]] },
    // 22
    { hint: "Every cell is on a line.",
      set: [[17,1]] },
    // 23
    { hint: "Suppose C1–D1 is a line.\nThen C1–C2 and D1–D2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a cross.",
      set: [[4,2]] },
    // 24
    { hint: "Every cell is on a line.",
      set: [[7,1]] },
    // 25
    { hint: "Suppose B1–C1 is a line.\nThen B1–B2 and C1–C2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a cross.",
      set: [[2,2]] },
    // 26
    { hint: "Every cell is on a line.",
      set: [[3,1]] },
    // 27
    { hint: "Every cell is on a line.",
      set: [[5,1]] },
    // 28
    { hint: "Lines are straight; they never turn.",
      set: [[11,2]] },
    // 29
    { hint: "Suppose B2–B3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a line.",
      set: [[12,1]] },
    // 30
    { hint: "Lines are straight; they never turn.",
      set: [[20,2]] },
    // 31
    { hint: "Suppose B3–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–B4 must be a line.",
      set: [[21,1]] },
    // 32
    { hint: "Lines are straight; they never turn.",
      set: [[27,2]] },
    // 33
    { hint: "Lines are straight; they never turn.",
      set: [[29,2]] },
    // 34
    { hint: "Suppose A4–A5 is a line.\nThen A5–B5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a cross.",
      set: [[28,2]] },
    // 35
    { hint: "Every cell is on a line.",
      set: [[19,1]] },
    // 36
    { hint: "Every cell is on a line.",
      set: [[36,1]] },
    // 37
    { hint: "Suppose C2–C3 is a cross.\nThen C3–C4 is a line, since every cell is on a line.\nThen C4–D4 is a cross, since lines are straight; they never turn.\nThen D3–D4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–C3 must be a line.",
      set: [[14,1]] },
    // 38
    { hint: "Suppose C3–C4 is a cross.\nThen C4–D4 is a line, since every cell is on a line.\nThen D3–D4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–C4 must be a line.",
      set: [[23,1]] },
    // 39
    { hint: "Lines are straight; they never turn.",
      set: [[31,2]] },
    // 40
    { hint: "Every cell is on a line.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
