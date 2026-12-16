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
    { hint: "Suppose C1–D1 is a cross.\nThen C2–D2 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–D1 must be a line.",
      set: [[4,1]] },
    // 2
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose A1–A2 is a cross.\nThen B1–B2, C1–C2 and D1–D2 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–A2 must be a line.",
      set: [[1,1]] },
    // 4
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[3,1]] },
    // 5
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[5,1]] },
    // 6
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose B1–C1 is a cross.\nThen B2–C2, B3–C3 and B4–C4 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–C1 must be a line.",
      set: [[2,1]] },
    // 8
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[9,1]] },
    // 9
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[16,1]] },
    // 10
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[22,1]] },
    // 11
    { hint: "Suppose A3–A4 is a cross.\nThen B3–B4, C3–C4 and D3–D4 are crosses, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–A4 must be a line.",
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
    { hint: "Suppose A1–B1 is a line.\nThen A2–B2, A3–B3 and A4–B4 are lines, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 16
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[7,2]] },
    // 17
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[14,2]] },
    // 18
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose A2–A3 is a line.\nThen B2–B3 and C2–C3 are lines, since lines turn only at dots, so this line goes straight on.\nThen C3–D3 and D2–D3 are crosses, since lines never cross at a dot.\nThen C4–D4 is a cross, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–A3 must be a cross.",
      set: [[8,2]] },
    // 20
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[10,2]] },
    // 21
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose C3–D3 is a line.\nThen D2–D3 is a cross, since lines never cross at a dot.\nThen C4–D4 is a line, since lines turn only at dots, so this line goes straight on.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–D3 must be a cross.",
      set: [[18,2]] },
    // 23
    { hint: "Lines turn only at dots, so this line goes straight on.",
      set: [[23,2]] },
    // 24
    { hint: "Suppose D2–D3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D3 must be a line.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
