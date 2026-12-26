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
    { hint: "Suppose C1–D1 is a cross.\nNow the region at B1–C1 has two kinds of animals. So C1–D1 is a line.",
      set: [[4,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,1]] },
    // 3
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[26,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[48,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[57,1]] },
    // 7
    { hint: "Suppose B2–C2 is a cross.\nNow the region at D1–D2 has two kinds of animals. So B2–C2 is a line.",
      set: [[13,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[2,1]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,1]] },
    // 10
    { hint: "Suppose B3–B4 is a cross.\nNow the region at B2–C2 has two kinds of animals. So B3–B4 is a line.",
      set: [[25,1]] },
    // 11
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[23,1]] },
    // 12
    { hint: "Lines never cross at a dot.",
      set: [[35,2],[27,2]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,2]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,2]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[32,2]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[46,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[56,2]] },
    // 18
    { hint: "Suppose F2–F3 is a cross.\nNow the region at A2–B2 has two kinds of animals. So F2–F3 is a line.",
      set: [[21,1]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,1]] },
    // 20
    { hint: "Suppose B4–B5 is a cross.\nNow the region at B2–B3 has two kinds of animals. So B4–B5 is a line.",
      set: [[36,1]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[34,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[38,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[40,1]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[42,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[43,1]] },
    // 26
    { hint: "Suppose A4–B4 is a line.\nNow the region at D2–D3 is closed without an animal. So A4–B4 is a cross.",
      set: [[33,2]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,2]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[0,2]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[44,2]] },
    // 31
    { hint: "Suppose A5–A6 is a cross.\nNow the region at B3–C3 has two kinds of animals. So A5–A6 is a line.",
      set: [[45,1]] },
    // 32
    { hint: "Suppose F5–F6 is a cross.\nNow the region at D3–D4 has two kinds of animals. So F5–F6 is a line.",
      set: [[54,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[53,1]] },
    // 34
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[51,1]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[49,1]] },
    // 36
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[47,1]] },
    // 37
    { hint: "Lines never cross at a dot.",
      set: [[55,2]] },
    // 38
    { hint: "Suppose D5–E5 is a line.\nNow the region at C3–C4 is closed without an animal. So D5–E5 is a cross.",
      set: [[50,2]] },
    // 39
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,2]] },
    // 40
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[28,2]] },
    // 41
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[58,2]] },
    // 42
    { hint: "Suppose E5–F5 is a line.\nNow the region at C3–C4 is closed without an animal. So E5–F5 is a cross.",
      set: [[52,2]] },
    // 43
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[41,2]] },
    // 44
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,2]] },
    // 45
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,2]] },
    // 46
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[8,2]] },
    // 47
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[59,2]] },
    // 48
    { hint: "Suppose A1–A2 is a line.\nThen B1–B2 is a line, since lines turn only at dots, so this line goes straight on.\nNow the region at A1–B1 is closed without an animal. So A1–A2 is a cross.",
      set: [[1,2]] },
    // 49
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,2]] },
    // 50
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,2]] },
    // 51
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,2]] },
    // 52
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,2]] },
    // 53
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[10,2]] },
    // 54
    { hint: "Suppose D1–E1 is a cross.\nNow the region at B1–B2 has two kinds of animals. So D1–E1 is a line.",
      set: [[6,1]] },
    // 55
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
