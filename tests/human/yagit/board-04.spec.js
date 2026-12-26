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
    { hint: "Suppose C1–D1 is a cross.\nNow the region at B1–C1 has two kinds of animals. So C1–D1 is a line.",
      set: [[4,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,1]] },
    // 3
    { hint: "Suppose D1–E1 is a cross.\nNow the region at B1–B2 has two kinds of animals. So D1–E1 is a line.",
      set: [[6,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[28,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[39,1]] },
    // 7
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[50,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[58,1]] },
    // 9
    { hint: "Suppose F1–F2 is a cross.\nNow the region at C1–C2 has two kinds of animals. So F1–F2 is a line.",
      set: [[10,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 11
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,1]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,1]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose A1–B1 is a line.\nNow the region at A1–B1 is closed without an animal. So A1–B1 is a cross.",
      set: [[0,2]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 17
    { hint: "Suppose D2–D3 is a line.\nNow the region at E1–E2 is closed without an animal. So D2–D3 is a cross.",
      set: [[18,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,2]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose F3–F4 is a cross.\nNow the region at A2–B2 has two kinds of animals. So F3–F4 is a line.",
      set: [[32,1]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[27,1]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[25,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[23,1]] },
    // 26
    { hint: "Suppose C3–D3 is a line.\nNow the region at E1–E2 is closed without an animal. So C3–D3 is a cross.",
      set: [[26,2]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[37,2]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[48,2]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[57,2]] },
    // 30
    { hint: "Suppose C2–C3 is a cross.\nNow a line ends at a dot. So C2–C3 is a line.",
      set: [[16,1]] },
    // 31
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,1]] },
    // 32
    { hint: "Suppose B2–C2 is a line.\nNow the region at E1–F1 is closed without an animal. So B2–C2 is a cross.",
      set: [[13,2]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[2,2]] },
    // 34
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,2]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[35,2]] },
    // 36
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[46,2]] },
    // 37
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[56,2]] },
    // 38
    { hint: "Suppose B4–B5 is a cross.\nNow the region at E2–F2 has two kinds of animals. So B4–B5 is a line.",
      set: [[36,1]] },
    // 39
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[34,1]] },
    // 40
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[38,1]] },
    // 41
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[40,1]] },
    // 42
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[42,1]] },
    // 43
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[43,1]] },
    // 44
    { hint: "Suppose A4–B4 is a line.\nNow the region at D2–D3 is closed without an animal. So A4–B4 is a cross.",
      set: [[33,2]] },
    // 45
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,2]] },
    // 46
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[44,2]] },
    // 47
    { hint: "Suppose A2–A3 is a cross.\nNow a line ends at a dot. So A2–A3 is a line.",
      set: [[12,1]] },
    // 48
    { hint: "Suppose E4–F4 is a cross.\nNow the region at A3–B3 has two kinds of animals. So E4–F4 is a line.",
      set: [[41,1]] },
    // 49
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[30,1]] },
    // 50
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,1]] },
    // 51
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[8,1]] },
    // 52
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[52,1]] },
    // 53
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[59,1]] },
    // 54
    { hint: "Suppose A5–A6 is a cross.\nNow the region at B3–C3 has two kinds of animals. So A5–A6 is a line.",
      set: [[45,1]] },
    // 55
    { hint: "Suppose B5–B6 is a cross.\nNow the region at B3–C3 has two kinds of animals. So B5–B6 is a line.",
      set: [[47,1]] },
    // 56
    { hint: "Lines never cross at a dot.",
      set: [[55,2]] },
    // 57
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[49,1]] },
    // 58
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[51,1]] },
    // 59
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[53,1]] },
    // 60
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
