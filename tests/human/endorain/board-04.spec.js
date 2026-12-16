// Endorain, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjYsImciOiIwNjA2MDkwMjAwMDAwNjA2MGEwYTAwMDAwNDAwMDAwMDAwMDAwNDBiMDEwNTA1MDMwNDBiMDEwMTA1MDUwNzA4MDgwMTA1MDUiLCJjIjoiLTEsNCwxLDEsMSwtMSwyLC0xLC0xLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "Suppose C1–C2 is a line.\nThen B1–C1, C1–D1, B2–C2 and C2–D2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–C2 must be a cross.",
      set: [[5,2]] },
    // 2
    { hint: "Suppose B1–C1 is a cross.\nThen C1–D1 is a line, since every cell is on a line.\nThen D1–D2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a line.",
      set: [[2,1]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose C1–D1 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[7,2]] },
    // 6
    { hint: "Suppose D1–E1 is a line.\nThen E1–E2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a cross.",
      set: [[6,2]] },
    // 7
    { hint: "Suppose E1–F1 is a line.\nThen E1–E2 and F1–F2 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1–F1 must be a cross.",
      set: [[8,2]] },
    // 8
    { hint: "Every cell is on a line.",
      set: [[9,1]] },
    // 9
    { hint: "Every cell is on a line.",
      set: [[10,1]] },
    // 10
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 11
    { hint: "Lines are straight; they never turn.",
      set: [[19,2]] },
    // 12
    { hint: "Suppose E2–E3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a line.",
      set: [[20,1]] },
    // 13
    { hint: "Lines are straight; they never turn.",
      set: [[28,2]] },
    // 14
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 15
    { hint: "Suppose E3–E4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3–E4 must be a line.",
      set: [[31,1]] },
    // 16
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 17
    { hint: "Lines are straight; they never turn.",
      set: [[41,2]] },
    // 18
    { hint: "Suppose F2–F3 is a cross.\nThen F3–F4 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2–F3 must be a line.",
      set: [[21,1]] },
    // 19
    { hint: "Suppose F3–F4 is a cross.\nThen F4–F5 is a line, since every cell is on a line.\nThen E5–F5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3–F4 must be a line.",
      set: [[32,1]] },
    // 20
    { hint: "Suppose F4–F5 is a line.\nThen E5–F5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4–F5 must be a cross.",
      set: [[43,2]] },
    // 21
    { hint: "Suppose E5–F5 is a cross.\nThen F5–F6 is a line, since every cell is on a line.\nThen E6–F6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5–F5 must be a line.",
      set: [[52,1]] },
    // 22
    { hint: "Lines are straight; they never turn.",
      set: [[42,2]] },
    // 23
    { hint: "Lines are straight; they never turn.",
      set: [[53,2]] },
    // 24
    { hint: "Lines are straight; they never turn.",
      set: [[54,2]] },
    // 25
    { hint: "Every cell is on a line.",
      set: [[59,1]] },
    // 26
    { hint: "Suppose D5–E5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5–E5 must be a line.",
      set: [[50,1]] },
    // 27
    { hint: "Lines are straight; they never turn.",
      set: [[40,2]] },
    // 28
    { hint: "Lines are straight; they never turn.",
      set: [[51,2]] },
    // 29
    { hint: "Suppose C5–D5 is a line.\nThen C4–C5 and C5–C6 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–D5 must be a cross.",
      set: [[48,2]] },
    // 30
    { hint: "Suppose D6–E6 is a cross.\nThen C6–D6 is a line, since every cell is on a line.\nThen C5–C6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6–E6 must be a line.",
      set: [[58,1]] },
    // 31
    { hint: "Suppose C6–D6 is a line.\nThen C5–C6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6–D6 must be a cross.",
      set: [[57,2]] },
    // 32
    { hint: "Suppose C2–C3 is a line.\nThen B2–C2 and C2–D2 are crosses, since lines are straight; they never turn.\nThen D2–D3 is a line, since every cell is on a line.\nThen B3–C3 and C3–D3 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–C3 must be a cross.",
      set: [[16,2]] },
    // 33
    { hint: "Suppose B2–C2 is a cross.\nThen C2–D2 is a line, since every cell is on a line.\nThen D2–D3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–C2 must be a line.",
      set: [[13,1]] },
    // 34
    { hint: "Lines are straight; they never turn.",
      set: [[14,2]] },
    // 35
    { hint: "Suppose A1–B1 is a cross.\nThen A1–A2 is a line, since every cell is on a line.\nThen A2–B2 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a line.",
      set: [[0,1]] },
    // 36
    { hint: "Lines are straight; they never turn.",
      set: [[1,2]] },
    // 37
    { hint: "Suppose A2–B2 is a cross.\nThen A2–A3 is a line, since every cell is on a line.\nThen A3–B3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a line.",
      set: [[11,1]] },
    // 38
    { hint: "Lines are straight; they never turn.",
      set: [[12,2]] },
    // 39
    { hint: "Suppose C2–D2 is a cross.\nThen D2–D3 is a line, since every cell is on a line.\nThen C3–D3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a line.",
      set: [[15,1]] },
    // 40
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 41
    { hint: "Suppose A4–B4 is a line.\nThen A3–A4, A4–A5, B3–B4 and B4–B5 are crosses, since lines are straight; they never turn.\nThen A3–B3 is a line, since every cell is on a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–B4 must be a cross.",
      set: [[33,2]] },
    // 42
    { hint: "Suppose A4–A5 is a cross.\nThen A3–A4 is a line, since every cell is on a line.\nThen A3–B3 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[34,1]] },
    // 43
    { hint: "Lines are straight; they never turn.",
      set: [[44,2]] },
    // 44
    { hint: "Suppose A3–B3 is a line.\nThen A3–A4 and B3–B4 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a cross.",
      set: [[22,2]] },
    // 45
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
    // 46
    { hint: "Suppose A5–A6 is a cross.\nThen A6–B6 is a line, since every cell is on a line.\nThen B5–B6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–A6 must be a line.",
      set: [[45,1]] },
    // 47
    { hint: "Lines are straight; they never turn.",
      set: [[55,2]] },
    // 48
    { hint: "Suppose B5–B6 is a cross.\nThen B6–C6 is a line, since every cell is on a line.\nThen C5–C6 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a line.",
      set: [[47,1]] },
    // 49
    { hint: "Lines are straight; they never turn.",
      set: [[46,2]] },
    // 50
    { hint: "Lines are straight; they never turn.",
      set: [[56,2]] },
    // 51
    { hint: "Every cell is on a line.",
      set: [[49,1]] },
    // 52
    { hint: "Suppose B4–B5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–B5 must be a line.",
      set: [[36,1]] },
    // 53
    { hint: "Lines are straight; they never turn.",
      set: [[35,2]] },
    // 54
    { hint: "Suppose B3–C3 is a line.\nThen B3–B4 and C3–C4 are crosses, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–C3 must be a cross.",
      set: [[24,2]] },
    // 55
    { hint: "Every cell is on a line.",
      set: [[25,1]] },
    // 56
    { hint: "Suppose C3–D3 is a line.\nThen C3–C4 and D3–D4 are crosses, since lines are straight; they never turn.\nThen C4–D4 is a line, since every cell is on a line.\nThen C4–C5 is a cross, since lines are straight; they never turn.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–D3 must be a cross.",
      set: [[26,2]] },
    // 57
    { hint: "Every cell is on a line.",
      set: [[27,1]] },
    // 58
    { hint: "Every cell is on a line.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
