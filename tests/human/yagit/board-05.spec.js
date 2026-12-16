// Yagit, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjYsIm0iOiIwLDAsMSwyLDAsMCwwLDIsMSwwLDAsMSwyLDIsMCwwLDIsMCwwLDEsMCwwLDAsMiwyLDIsMCwwLDAsMiwxLDAsMCwxLDAsMSIsImQiOiIwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDEwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose A5–A6 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–A6 must be a line.",
      set: [[45,1]] },
    // 2
    { hint: "Suppose A3–A4 is a cross.\nThen B3–B4 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
      set: [[23,1]] },
    // 3
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 4
    { hint: "Suppose B1–C1 is a cross.\nThen B2–C2 and B3–C3 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a line.",
      set: [[2,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[13,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,1]] },
    // 7
    { hint: "Lines never cross at a dot.",
      set: [[35,2],[27,2]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,2]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,2]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,2]] },
    // 11
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[46,2]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[56,2]] },
    // 13
    { hint: "Suppose E2–E3 is a cross.\nThen F2–F3 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a line.",
      set: [[20,1]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,1]] },
    // 15
    { hint: "Suppose B5–B6 is a cross.\nThen C5–C6, D5–D6, E5–E6 and F5–F6 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a line.",
      set: [[47,1]] },
    // 16
    { hint: "Lines never cross at a dot.",
      set: [[44,2],[55,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[33,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,2]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[0,2]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[49,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[51,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[53,1]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[54,1]] },
    // 25
    { hint: "Suppose A1–A2 is a line.\nThen B1–B2, C1–C2, D1–D2, E1–E2 and F1–F2 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–A2 must be a cross.",
      set: [[1,2]] },
    // 26
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,2]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,2]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,2]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,2]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[10,2]] },
    // 31
    { hint: "Suppose C1–D1 is a cross.\nThen C2–D2, C3–D3, C4–D4, C5–D5 and C6–D6 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[26,1]] },
    // 34
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,1]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[48,1]] },
    // 36
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[57,1]] },
    // 37
    { hint: "Suppose A4–A5 is a cross.\nThen B4–B5, C4–C5, D4–D5, E4–E5 and F4–F5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[34,1]] },
    // 38
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[36,1]] },
    // 39
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[38,1]] },
    // 40
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[40,1]] },
    // 41
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[42,1]] },
    // 42
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[43,1]] },
    // 43
    { hint: "Suppose D3–E3 is a line.\nThen D2–E2 and D2–D3 are crosses, since lines never cross at a dot.\nThen D4–E4, D5–E5 and D6–E6 are lines, since lines turn only at dots, so this line goes straight on.\nThen D1–E1, C2–C3, B2–B3 and A2–A3 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3–E3 must be a cross.",
      set: [[28,2]] },
    // 44
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,2]] },
    // 45
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[50,2]] },
    // 46
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[58,2]] },
    // 47
    { hint: "Suppose E1–F1 is a line.\nThen E2–F2, E3–F3, E4–F4, E5–F5 and E6–F6 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1–F1 must be a cross.",
      set: [[8,2]] },
    // 48
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,2]] },
    // 49
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,2]] },
    // 50
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[41,2]] },
    // 51
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[52,2]] },
    // 52
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[59,2]] },
    // 53
    { hint: "Suppose D1–E1 is a cross.\nThen D2–E2 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a line.",
      set: [[6,1]] },
    // 54
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
