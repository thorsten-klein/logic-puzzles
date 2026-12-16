// Yagit, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjUsIm0iOiIyLDAsMCwwLDIsMiwxLDAsMCwwLDIsMCwwLDIsMCwyLDAsMCwwLDEsMSwwLDAsMCwxIiwiZCI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A1–B1 is a cross.\nThen A2–B2, A3–B3, A4–B4 and A5–B5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a line.",
      set: [[0,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 3
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[18,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[27,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[36,1]] },
    // 6
    { hint: "Suppose A4–A5 is a cross.\nThen B4–B5, C4–C5, D4–D5 and E4–E5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[28,1]] },
    // 7
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,1]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[34,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[35,1]] },
    // 11
    { hint: "Suppose B1–C1 is a line.\nThen B2–C2, B3–C3, B4–C4 and B5–C5 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a cross.",
      set: [[2,2]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,2]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,2]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,2]] },
    // 16
    { hint: "Suppose C1–D1 is a line.\nThen C2–D2, C3–D3, C4–D4 and C5–D5 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a cross.",
      set: [[4,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[13,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,2]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,2]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[38,2]] },
    // 21
    { hint: "Suppose D1–E1 is a line.\nThen D2–E2, D3–E3, D4–E4 and D5–E5 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a cross.",
      set: [[6,2]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,2]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,2]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[33,2]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,2]] },
    // 26
    { hint: "Suppose A1–A2 is a cross.\nThen B1–B2, C1–C2, D1–D2 and E1–E2 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–A2 must be a line.",
      set: [[1,1]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,1]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,1]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[8,1]] },
    // 31
    { hint: "Suppose A2–A3 is a cross.\nThen B2–B3, C2–C3, D2–D3 and E2–E3 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a line.",
      set: [[10,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[12,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,1]] },
    // 34
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
    // 36
    { hint: "Suppose A3–A4 is a cross.\nThen B3–B4, C3–C4, D3–D4 and E3–E4 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
      set: [[19,1]] },
    // 37
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,1]] },
    // 38
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[23,1]] },
    // 39
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 40
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
