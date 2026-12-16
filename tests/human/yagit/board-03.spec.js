// Yagit, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjUsIm0iOiIxLDEsMSwxLDIsMSwwLDEsMSwyLDIsMiwyLDIsMiwyLDIsMSwxLDEsMiwxLDAsMiwwIiwiZCI6IjAwMDAwMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1–E1 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a line.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose D2–E2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–E2 must be a line.",
      set: [[15,1]] },
    // 3
    { hint: "Lines never cross at a dot.",
      set: [[7,2],[8,2]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,2]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,2]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose A2–A3 is a cross.\nThen B2–B3, C2–C3 and D2–D3 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a line.",
      set: [[10,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[12,1]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 11
    { hint: "Lines never cross at a dot.",
      set: [[24,2],[17,2]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[33,2]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,2]] },
    // 14
    { hint: "Suppose A1–B1 is a cross.\nThen A2–B2, A3–B3, A4–B4 and A5–B5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a line.",
      set: [[0,1]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[18,1]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[27,1]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[36,1]] },
    // 19
    { hint: "Suppose B1–C1 is a cross.\nThen B2–C2, B3–C3, B4–C4 and B5–C5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a line.",
      set: [[2,1]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,1]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,1]] },
    // 24
    { hint: "Suppose A3–A4 is a cross.\nThen B3–B4, C3–C4, D3–D4 and E3–E4 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
      set: [[19,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,1]] },
    // 26
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[23,1]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[26,1]] },
    // 29
    { hint: "Suppose A4–A5 is a cross.\nThen B4–B5, C4–C5, D4–D5 and E4–E5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[28,1]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,1]] },
    // 31
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[34,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
