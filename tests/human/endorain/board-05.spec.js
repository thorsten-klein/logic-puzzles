// Endorain, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjYsImciOiIwNjAyMDcwNzBiMGIwNjA1MDEwMTBiMGIwOTA1MDEwYjBiMGIwOTA1MDgwODA4MDgwMDAzMDMwYTA0MDQwMDAzMGEwYTA0MDQiLCJjIjoiMSwtMSwwLDMsLTEsMiwtMSwxLDQsLTEsMywzIn19',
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
    { hint: "Suppose D1–D2 is a line.\nThen C1–D1, D1–E1, C2–D2 and D2–E2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–D2 must be a cross.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose C1–D1 is a cross.\nThen D1–E1 is a line, since every cell is on a line.\nThen E1–E2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
    // 8
    { hint: "Suppose D1–E1 is a line.\nThen E1–E2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a cross.",
      set: [[6,2]] },
    // 9
    { hint: "Suppose E1–F1 is a line.\nThen E1–E2 and F1–F2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1–F1 must be a cross.",
      set: [[8,2]] },
    // 10
    { hint: "Every cell is on a line.",
      set: [[9,1]] },
    // 11
    { hint: "Every cell is on a line.",
      set: [[10,1]] },
    // 12
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 13
    { hint: "Lines are straight; they never turn.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose E2–E3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a line.",
      set: [[20,1]] },
    // 15
    { hint: "Lines are straight; they never turn.",
      set: [[28,2]] },
    // 16
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose E3–E4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3–E4 must be a line.",
      set: [[31,1]] },
    // 18
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 19
    { hint: "Lines are straight; they never turn.",
      set: [[41,2]] },
    // 20
    { hint: "Suppose F2–F3 is a cross.\nThen F3–F4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2–F3 must be a line.",
      set: [[21,1]] },
    // 21
    { hint: "Suppose F3–F4 is a cross.\nThen F4–F5 is a line, since every cell is on a line.\nThen E5–F5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3–F4 must be a line.",
      set: [[32,1]] },
    // 22
    { hint: "Suppose F4–F5 is a line.\nThen E5–F5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4–F5 must be a cross.",
      set: [[43,2]] },
    // 23
    { hint: "Suppose E5–F5 is a cross.\nThen F5–F6 is a line, since every cell is on a line.\nThen E6–F6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5–F5 must be a line.",
      set: [[52,1]] },
    // 24
    { hint: "Lines are straight; they never turn.",
      set: [[42,2]] },
    // 25
    { hint: "Lines are straight; they never turn.",
      set: [[53,2]] },
    // 26
    { hint: "Lines are straight; they never turn.",
      set: [[54,2]] },
    // 27
    { hint: "Every cell is on a line.",
      set: [[59,1]] },
    // 28
    { hint: "Suppose D5–E5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5–E5 must be a line.",
      set: [[50,1]] },
    // 29
    { hint: "Lines are straight; they never turn.",
      set: [[40,2]] },
    // 30
    { hint: "Lines are straight; they never turn.",
      set: [[51,2]] },
    // 31
    { hint: "Suppose C5–D5 is a line.\nThen C4–C5 and C5–C6 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–D5 must be a cross.",
      set: [[48,2]] },
    // 32
    { hint: "Suppose D6–E6 is a cross.\nThen C6–D6 is a line, since every cell is on a line.\nThen C5–C6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6–E6 must be a line.",
      set: [[58,1]] },
    // 33
    { hint: "Suppose C6–D6 is a line.\nThen C5–C6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6–D6 must be a cross.",
      set: [[57,2]] },
    // 34
    { hint: "Suppose A5–B5 is a line.\nThen A4–A5, A5–A6, B4–B5 and B5–B6 are crosses, since lines are straight; they never turn.\nThen A6–B6 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–B5 must be a cross.",
      set: [[44,2]] },
    // 35
    { hint: "Suppose A4–A5 is a cross.\nThen A5–A6 is a line, since every cell is on a line.\nThen A6–B6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[34,1]] },
    // 36
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 37
    { hint: "Suppose A5–A6 is a cross.\nThen A6–B6 is a line, since every cell is on a line.\nThen B5–B6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–A6 must be a line.",
      set: [[45,1]] },
    // 38
    { hint: "Lines are straight; they never turn.",
      set: [[55,2]] },
    // 39
    { hint: "Suppose B5–C5 is a line.\nThen B4–B5, B5–B6, C4–C5 and C5–C6 are crosses, since lines are straight; they never turn.\nThen B6–C6 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–C5 must be a cross.",
      set: [[46,2]] },
    // 40
    { hint: "Suppose B4–B5 is a cross.\nThen B5–B6 is a line, since every cell is on a line.\nThen B6–C6 is a cross, since lines are straight; they never turn.\nThen C5–C6 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–B5 must be a line.",
      set: [[36,1]] },
    // 41
    { hint: "Lines are straight; they never turn.",
      set: [[35,2]] },
    // 42
    { hint: "Suppose B5–B6 is a line.\nThen B6–C6 is a cross, since lines are straight; they never turn.\nThen C5–C6 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a cross.",
      set: [[47,2]] },
    // 43
    { hint: "Every cell is on a line.",
      set: [[56,1]] },
    // 44
    { hint: "Lines are straight; they never turn.",
      set: [[49,2]] },
    // 45
    { hint: "Every cell is on a line.",
      set: [[38,1]] },
    // 46
    { hint: "Lines are straight; they never turn.",
      set: [[37,2]] },
    // 47
    { hint: "Every cell is on a line.",
      set: [[29,1]] },
    // 48
    { hint: "Lines are straight; they never turn.",
      set: [[26,2]] },
    // 49
    { hint: "Suppose C2–D2 is a cross.\nThen D2–D3 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a line.",
      set: [[15,1]] },
    // 50
    { hint: "Lines are straight; they never turn.",
      set: [[16,2]] },
    // 51
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 52
    { hint: "Suppose B2–C2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–C2 must be a line.",
      set: [[13,1]] },
    // 53
    { hint: "Lines are straight; they never turn.",
      set: [[14,2]] },
    // 54
    { hint: "Suppose B3–C3 is a cross.\nThen C3–C4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–C3 must be a line.",
      set: [[24,1]] },
    // 55
    { hint: "Lines are straight; they never turn.",
      set: [[25,2]] },
    // 56
    { hint: "Lines are straight; they never turn.",
      set: [[27,2]] },
    // 57
    { hint: "Suppose A2–B2 is a cross.\nThen A2–A3 is a line, since every cell is on a line.\nThen A3–B3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a line.",
      set: [[11,1]] },
    // 58
    { hint: "Lines are straight; they never turn.",
      set: [[12,2]] },
    // 59
    { hint: "Suppose A3–B3 is a line.\nThen A3–A4 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a cross.",
      set: [[22,2]] },
    // 60
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
