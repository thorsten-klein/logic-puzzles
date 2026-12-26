// Endorain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjUsImciOiIwNDA0MDQwMTAzMDAwNDA0MDEwMzAwMDQwNTAxMDcwMDAyMDIwNzA3MDIwMjA2MDYwNiIsImMiOiIxLDEsMywxLC0xLDAsLTEsMyIsInByZXNldCI6IjAwMDAwMDAwMDAxMDAwMDAxMTAwMDAwMDAwMDAyMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Lines are straight; they never turn.",
      set: [[9,2]] },
    // 2
    { hint: "Lines are straight; they never turn.",
      set: [[13,2]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 4
    { hint: "Lines are straight; they never turn.",
      set: [[18,2]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[22,2]] },
    // 6
    { hint: "Lines are straight; they never turn.",
      set: [[24,2]] },
    // 7
    { hint: "Every cell is on a line.",
      set: [[36,1]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 9
    { hint: "Suppose E3–E4 is a line.\nNow the room at C2–C3 can not get 3 line ends. So E3–E4 is a cross.",
      set: [[26,2]] },
    // 10
    { hint: "Suppose B5–C5 is a cross.\nNow a line has both its ends in the room at B3–C3. So B5–C5 is a line.",
      set: [[37,1]] },
    // 11
    { hint: "Lines are straight; they never turn.",
      set: [[32,2]] },
    // 12
    { hint: "Suppose D1–E1 is a line.\nThen E1–E2 is a cross, since lines are straight; they never turn.\nNow the room at C1–D1 has more than 1 line ends. So D1–E1 is a cross.",
      set: [[6,2]] },
    // 13
    { hint: "Every cell is on a line.",
      set: [[8,1]] },
    // 14
    { hint: "Suppose C1–D1 is a line.\nThen D1–D2 is a cross, since lines are straight; they never turn.\nNow the room at B1–B2 has more than 1 line ends. So C1–D1 is a cross.",
      set: [[4,2]] },
    // 15
    { hint: "Every cell is on a line.",
      set: [[7,1]] },
    // 16
    { hint: "Suppose D3–D4 is a cross.\nNow a line has both its ends in the room at B1–B2. So D3–D4 is a line.",
      set: [[25,1]] },
    // 17
    { hint: "Lines are straight; they never turn.",
      set: [[31,2]] },
    // 18
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 19
    { hint: "Every cell is on a line.",
      set: [[35,1]] },
    // 20
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 21
    { hint: "Suppose D4–D5 is a line.\nNow the room at C2–C3 can not get 3 line ends. So D4–D5 is a cross.",
      set: [[34,2]] },
    // 22
    { hint: "Every cell is on a line.",
      set: [[38,1]] },
    // 23
    { hint: "Suppose A3–A4 is a cross.\nThen A4–B4 is a line, since every cell is on a line.\nNow the room at C1–C2 has more than 1 line ends. So A3–A4 is a line.",
      set: [[19,1]] },
    // 24
    { hint: "Lines are straight; they never turn.",
      set: [[27,2]] },
    // 25
    { hint: "Suppose A1–A2 is a cross.\nNow a line has both its ends in the room at C1–C2. So A1–A2 is a line.",
      set: [[1,1]] },
    // 26
    { hint: "Lines are straight; they never turn.",
      set: [[0,2]] },
    // 27
    { hint: "Suppose B1–C1 is a line.\nThen B1–B2 and C1–C2 are crosses, since lines are straight; they never turn.\nNow a line has both its ends in the room at A1–A2. So B1–C1 is a cross.",
      set: [[2,2]] },
    // 28
    { hint: "Every cell is on a line.",
      set: [[3,1]] },
    // 29
    { hint: "Every cell is on a line.",
      set: [[5,1]] },
    // 30
    { hint: "Lines are straight; they never turn.",
      set: [[11,2]] },
    // 31
    { hint: "Suppose B2–B3 is a cross.\nNow a line has both its ends in the room at A1–A2. So B2–B3 is a line.",
      set: [[12,1]] },
    // 32
    { hint: "Lines are straight; they never turn.",
      set: [[20,2]] },
    // 33
    { hint: "Suppose C2–C3 is a cross.\nNow a line has both its ends in the room at B1–C1. So C2–C3 is a line.",
      set: [[14,1]] },
    // 34
    { hint: "Suppose B3–B4 is a cross.\nNow a line has both its ends in the room at A1–A2. So B3–B4 is a line.",
      set: [[21,1]] },
    // 35
    { hint: "Lines are straight; they never turn.",
      set: [[29,2]] },
    // 36
    { hint: "Every cell is on a line.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
