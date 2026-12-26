// Yagit, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjQsIm0iOiIxLDEsMiwxLDAsMiwyLDEsMiwwLDIsMCwxLDAsMiwwIiwiZCI6IjAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose B1–C1 is a cross.\nNow the region at A1–A2 has two kinds of animals. So B1–C1 is a line.",
      set: [[2,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 3
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,1]] },
    // 5
    { hint: "Suppose B1–B2 is a cross.\nNow the region at A1–A2 has two kinds of animals. So B1–B2 is a line.",
      set: [[3,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[1,1]] },
    // 7
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[6,1]] },
    // 9
    { hint: "Suppose C1–D1 is a cross.\nNow the region at B1–C1 has two kinds of animals. So C1–D1 is a line.",
      set: [[4,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,1]] },
    // 11
    { hint: "Suppose A3–A4 is a cross.\nNow the region at A2–A3 has two kinds of animals. So A3–A4 is a line.",
      set: [[15,1]] },
    // 12
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[17,1]] },
    // 13
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[19,1]] },
    // 14
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[20,1]] },
    // 15
    { hint: "Suppose A4–B4 is a line.\nNow the region at D2–D3 is closed without an animal. So A4–B4 is a cross.",
      set: [[21,2]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[0,2]] },
    // 19
    { hint: "Suppose C4–D4 is a line.\nNow the region at A3–A4 is closed without an animal. So C4–D4 is a cross.",
      set: [[23,2]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[18,2]] },
    // 21
    { hint: "Suppose D2–D3 is a cross.\nNow the region at A2–B2 has two kinds of animals. So D2–D3 is a line.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
