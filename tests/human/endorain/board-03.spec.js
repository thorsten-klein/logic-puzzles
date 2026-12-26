// Endorain, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjUsImciOiIwNTA1MDYwNjA2MDUwNTA2MDMwMzAyMDMwMzAzMDMwMTA0MDQwNDAwMDEwNzA0MDQwMCIsImMiOiIxLDEsMSw1LDIsLTEsMywtMSIsInByZXNldCI6IjEwMDAxMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAxMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Lines are straight; they never turn.",
      set: [[1,2]] },
    // 2
    { hint: "Lines are straight; they never turn.",
      set: [[3,2]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[5,2]] },
    // 4
    { hint: "Lines are straight; they never turn.",
      set: [[7,2]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 6
    { hint: "Lines are straight; they never turn.",
      set: [[27,2]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[31,2]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 9
    { hint: "Lines are straight; they never turn.",
      set: [[38,2]] },
    // 10
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 11
    { hint: "Every cell is on a line.",
      set: [[35,1]] },
    // 12
    { hint: "Suppose B1–C1 is a cross.\nNow a line has both its ends in the room at A1–B1. So B1–C1 is a line.",
      set: [[2,1]] },
    // 13
    { hint: "Suppose D1–E1 is a line.\nNow the room at B1–C1 can not get 3 line ends. So D1–E1 is a cross.",
      set: [[6,2]] },
    // 14
    { hint: "Every cell is on a line.",
      set: [[8,1]] },
    // 15
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 16
    { hint: "Suppose A2–A3 is a line.\nNow the room at A2–A3 can not get 1 line ends. So A2–A3 is a cross.",
      set: [[10,2]] },
    // 17
    { hint: "Every cell is on a line.",
      set: [[9,1]] },
    // 18
    { hint: "Lines are straight; they never turn.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose B2–C2 is a cross.\nNow a line has both its ends in the room at C1–C2. So B2–C2 is a line.",
      set: [[11,1]] },
    // 20
    { hint: "Lines are straight; they never turn.",
      set: [[14,2]] },
    // 21
    { hint: "Suppose C2–D2 is a line.\nNow the room at B1–C1 can not get 3 line ends. So C2–D2 is a cross.",
      set: [[13,2]] },
    // 22
    { hint: "Every cell is on a line.",
      set: [[16,1]] },
    // 23
    { hint: "Lines are straight; they never turn.",
      set: [[22,2]] },
    // 24
    { hint: "Lines are straight; they never turn.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose D3–D4 is a cross.\nNow a line has both its ends in the room at E1–E2. So D3–D4 is a line.",
      set: [[25,1]] },
    // 26
    { hint: "Suppose E2–E3 is a line.\nNow the room at E1–E2 can not get 5 line ends. So E2–E3 is a cross.",
      set: [[17,2]] },
    // 27
    { hint: "Every cell is on a line.",
      set: [[26,1]] },
    // 28
    { hint: "Suppose A4–A5 is a cross.\nThen A5–B5 is a line, since every cell is on a line.\nNow the room at D2–E2 has more than 1 line ends. So A4–A5 is a line.",
      set: [[28,1]] },
    // 29
    { hint: "Lines are straight; they never turn.",
      set: [[36,2]] },
    // 30
    { hint: "Suppose B3–C3 is a line.\nThen B3–B4 and C3–C4 are crosses, since lines are straight; they never turn.\nNow a line has both its ends in the room at B2–C2. So B3–C3 is a cross.",
      set: [[20,2]] },
    // 31
    { hint: "Every cell is on a line.",
      set: [[21,1]] },
    // 32
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
    // 33
    { hint: "Lines are straight; they never turn.",
      set: [[29,2]] },
    // 34
    { hint: "Suppose C4–C5 is a cross.\nThen B5–C5 is a line, since every cell is on a line.\nNow the room at D2–D3 has more than 2 line ends. So C4–C5 is a line.",
      set: [[32,1]] },
    // 35
    { hint: "Lines are straight; they never turn.",
      set: [[37,2]] },
    // 36
    { hint: "Every cell is on a line.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
