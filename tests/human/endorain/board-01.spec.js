// Endorain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjQsImciOiIwMzA0MDAwMDA0MDQwMjAyMDQwNDAyMDIwNDAxMDEwMSIsImMiOiIxLDEsLTEsLTEsMyIsInByZXNldCI6IjAwMDAwMDAwMDAwMTAwMDAwMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Lines are straight; they never turn.",
      set: [[5,2]] },
    // 2
    { hint: "Lines are straight; they never turn.",
      set: [[12,2]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[6,2]] },
    // 4
    { hint: "Every cell is on a line.",
      set: [[4,1]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[13,2]] },
    // 6
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[19,2]] },
    // 8
    { hint: "Suppose B1–C1 is a cross.\nNow a line has both its ends in the room at B1–C1. So B1–C1 is a line.",
      set: [[2,1]] },
    // 9
    { hint: "Lines are straight; they never turn.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose B2–C2 is a cross.\nNow a line has both its ends in the room at D1–D2. So B2–C2 is a line.",
      set: [[9,1]] },
    // 11
    { hint: "Lines are straight; they never turn.",
      set: [[10,2]] },
    // 12
    { hint: "Suppose D3–D4 is a line.\nThen C4–D4 is a cross, since lines are straight; they never turn.\nNow the room at D2–D3 has more than 1 line ends. So D3–D4 is a cross.",
      set: [[20,2]] },
    // 13
    { hint: "Every cell is on a line.",
      set: [[18,1]] },
    // 14
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
    // 15
    { hint: "Suppose B3–C3 is a cross.\nNow a line has both its ends in the room at B2–B3. So B3–C3 is a line.",
      set: [[16,1]] },
    // 16
    { hint: "Suppose A4–B4 is a cross.\nNow a line has both its ends in the room at D2–D3. So A4–B4 is a line.",
      set: [[21,1]] },
    // 17
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 18
    { hint: "Suppose A2–A3 is a line.\nThen A2–B2 and A3–B3 are crosses, since lines are straight; they never turn.\nNow the room at A1–A2 has more than 3 line ends. So A2–A3 is a cross.",
      set: [[8,2]] },
    // 19
    { hint: "Every cell is on a line.",
      set: [[14,1]] },
    // 20
    { hint: "Suppose A1–A2 is a line.\nThen A2–B2 is a cross, since lines are straight; they never turn.\nNow the room at A1–A2 has more than 3 line ends. So A1–A2 is a cross.",
      set: [[1,2]] },
    // 21
    { hint: "Every cell is on a line.",
      set: [[0,1]] },
    // 22
    { hint: "Every cell is on a line.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
