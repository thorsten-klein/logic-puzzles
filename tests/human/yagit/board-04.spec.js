// Yagit, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjYsIm0iOiIwLDIsMiwxLDIsMiwxLDAsMCwwLDAsMSwwLDAsMSwwLDEsMSwwLDAsMCwyLDEsMiwwLDAsMSwwLDIsMiwyLDIsMCwyLDIsMSIsImQiOiIwMDAwMDAwMDAwMDAwMDAxMDEwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose C1–D1 is a cross.\nThen C2–D2 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,1]] },
    // 3
    { hint: "Suppose B5–B6 is a cross.\nThen C5–C6, D5–D6, E5–E6 and F5–F6 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a line.",
      set: [[47,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[49,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[51,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[53,1]] },
    // 7
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[54,1]] },
    // 8
    { hint: "Suppose A1–A2 is a cross.\nThen B1–B2, C1–C2, D1–D2, E1–E2 and F1–F2 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–A2 must be a line.",
      set: [[1,1]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 11
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,1]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[10,1]] },
    // 14
    { hint: "Suppose A1–B1 is a line.\nThen A2–B2 is a line, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 16
    { hint: "Suppose D1–E1 is a cross.\nThen D2–E2, D3–E3, D4–E4, D5–E5 and D6–E6 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–E1 must be a line.",
      set: [[6,1]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[28,1]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,1]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[50,1]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[58,1]] },
    // 22
    { hint: "Suppose E1–F1 is a cross.\nThen E2–F2, E3–F3, E4–F4, E5–F5 and E6–F6 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1–F1 must be a line.",
      set: [[8,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,1]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[41,1]] },
    // 26
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[52,1]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[59,1]] },
    // 28
    { hint: "Suppose A3–A4 is a cross.\nThen B3–B4, C3–C4, D3–D4, E3–E4 and F3–F4 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
      set: [[23,1]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[27,1]] },
    // 31
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,1]] },
    // 34
    { hint: "Suppose A4–A5 is a cross.\nThen B4–B5, C4–C5, D4–D5, E4–E5 and F4–F5 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–A5 must be a line.",
      set: [[34,1]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[36,1]] },
    // 36
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[38,1]] },
    // 37
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[40,1]] },
    // 38
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[42,1]] },
    // 39
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[43,1]] },
    // 40
    { hint: "Suppose A3–B3 is a line.\nThen A4–B4 and A5–B5 are lines, since lines turn only at dots, so this line goes straight on.\nThen A6–B6 and A5–A6 are crosses, since lines never cross at a dot.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a cross.",
      set: [[22,2]] },
    // 41
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[33,2]] },
    // 42
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[44,2]] },
    // 43
    { hint: "Suppose B1–C1 is a line.\nThen B2–C2, B3–C3, B4–C4, B5–C5 and B6–C6 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a cross.",
      set: [[2,2]] },
    // 44
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[13,2]] },
    // 45
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,2]] },
    // 46
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[35,2]] },
    // 47
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[46,2]] },
    // 48
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[56,2]] },
    // 49
    { hint: "Suppose A5–A6 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–A6 must be a line.",
      set: [[45,1]] },
    // 50
    { hint: "Lines never cross at a dot.",
      set: [[55,2]] },
    // 51
    { hint: "Suppose D2–D3 is a line.\nThen C3–D3 and C2–C3 are crosses, since lines never cross at a dot.\nThen E2–E3 and F2–F3 are lines, since lines turn only at dots, so this line goes straight on.\nThen C4–D4, C5–D5, C6–D6 and B2–B3 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D3 must be a cross.",
      set: [[18,2]] },
    // 52
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,2]] },
    // 53
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,2]] },
    // 54
    { hint: "Suppose C3–D3 is a line.\nThen C2–C3 is a cross, since lines never cross at a dot.\nThen C4–D4, C5–D5 and C6–D6 are lines, since lines turn only at dots, so this line goes straight on.\nThen B2–B3 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–D3 must be a cross.",
      set: [[26,2]] },
    // 55
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,2]] },
    // 56
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[48,2]] },
    // 57
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[57,2]] },
    // 58
    { hint: "Suppose B2–B3 is a cross.\nThen C2–C3 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a line.",
      set: [[14,1]] },
    // 59
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 60
    { hint: "Suppose A2–A3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a line.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
