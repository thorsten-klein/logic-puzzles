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
    { hint: "Suppose D1–E1 is a cross.\nNow the region at B1–B2 has two kinds of animals. So D1–E1 is a line.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose A2–A3 is a cross.\nNow the region at C1–C2 has two kinds of animals. So A2–A3 is a line.",
      set: [[10,1]] },
    // 3
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[12,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 6
    { hint: "Suppose D2–E2 is a cross.\nNow the region at E1–E2 has two kinds of animals. So D2–E2 is a line.",
      set: [[15,1]] },
    // 7
    { hint: "Lines never cross at a dot.",
      set: [[7,2],[8,2]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,2]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,2]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[1,2]] },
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
    { hint: "Suppose C3–C4 is a cross.\nNow the region at B2–B3 has two kinds of animals. So C3–C4 is a line.",
      set: [[23,1]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,1]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,1]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[26,1]] },
    // 19
    { hint: "Suppose B4–C4 is a cross.\nNow the region at D2–D3 has two kinds of animals. So B4–C4 is a line.",
      set: [[29,1]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,1]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[2,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,1]] },
    // 24
    { hint: "Suppose B4–B5 is a cross.\nNow the region at D2–D3 has two kinds of animals. So B4–B5 is a line.",
      set: [[30,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[28,1]] },
    // 26
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,1]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[34,1]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[35,1]] },
    // 29
    { hint: "Suppose A5–B5 is a cross.\nNow the region at B3–C3 has two kinds of animals. So A5–B5 is a line.",
      set: [[36,1]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[27,1]] },
    // 31
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[18,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
