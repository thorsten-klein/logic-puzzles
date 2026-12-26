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
    { hint: "Suppose A2–B2 is a cross.\nNow the region at C1–C2 has two kinds of animals. So A2–B2 is a line.",
      set: [[9,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[0,1]] },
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
    { hint: "Suppose A4–A5 is a cross.\nNow the region at D2–E2 has two kinds of animals. So A4–A5 is a line.",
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
    { hint: "Suppose B5–C5 is a line.\nNow the region at B3–B4 is closed without an animal. So B5–C5 is a cross.",
      set: [[37,2]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[29,2]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,2]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,2]] },
    // 15
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[2,2]] },
    // 16
    { hint: "Suppose C5–D5 is a line.\nNow the region at B3–B4 is closed without an animal. So C5–D5 is a cross.",
      set: [[38,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[31,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,2]] },
    // 19
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[13,2]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[4,2]] },
    // 21
    { hint: "Suppose B2–B3 is a cross.\nNow the region at D1–E1 has two kinds of animals. So B2–B3 is a line.",
      set: [[12,1]] },
    // 22
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[10,1]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,1]] },
    // 24
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 25
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
    // 26
    { hint: "Suppose D5–E5 is a line.\nNow the region at B3–B4 is closed without an animal. So D5–E5 is a cross.",
      set: [[39,2]] },
    // 27
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[33,2]] },
    // 28
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[24,2]] },
    // 29
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[15,2]] },
    // 30
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[6,2]] },
    // 31
    { hint: "Suppose B1–B2 is a cross.\nNow the region at A1–A2 has two kinds of animals. So B1–B2 is a line.",
      set: [[3,1]] },
    // 32
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[1,1]] },
    // 33
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 34
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,1]] },
    // 35
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[8,1]] },
    // 36
    { hint: "Suppose B3–B4 is a cross.\nNow the region at B2–C2 has two kinds of animals. So B3–B4 is a line.",
      set: [[21,1]] },
    // 37
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,1]] },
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
