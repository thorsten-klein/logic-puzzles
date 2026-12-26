// Endorain, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjYsImciOiIwMDAwMDMwYjA3MDcwMDAwMDMwYjA3MDcwNTA1MDUwYjA3MDcwNTAxMDEwYTBhMDkwNjA2MDYwMjA0MDkwNjA4MDgwODA0MDQiLCJjIjoiMiwxLC0xLC0xLDIsMiwzLDIsLTEsMiwxLDIiLCJwcmVzZXQiOiIwMTAwMTAwMDAxMDAwMDEwMDAwMDAwMDAwMTAwMDAwMDAwMTAwMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Lines are straight; they never turn.",
      set: [[0,2]] },
    // 2
    { hint: "Lines are straight; they never turn.",
      set: [[5,2]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[7,2]] },
    // 4
    { hint: "Lines are straight; they never turn.",
      set: [[6,2]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[8,2]] },
    // 6
    { hint: "Every cell is on a line.",
      set: [[10,1]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[11,2]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[13,2]] },
    // 9
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 10
    { hint: "Lines are straight; they never turn.",
      set: [[19,2]] },
    // 11
    { hint: "A line passes a cell at most once.",
      set: [[22,2],[24,2]] },
    // 12
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 13
    { hint: "Lines are straight; they never turn.",
      set: [[35,2]] },
    // 14
    { hint: "Lines are straight; they never turn.",
      set: [[37,2]] },
    // 15
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 16
    { hint: "Lines are straight; they never turn.",
      set: [[44,2]] },
    // 17
    { hint: "Lines are straight; they never turn.",
      set: [[46,2]] },
    // 18
    { hint: "Lines are straight; they never turn.",
      set: [[48,2]] },
    // 19
    { hint: "Lines are straight; they never turn.",
      set: [[50,2]] },
    // 20
    { hint: "Suppose A2–A3 is a cross.\nNow a line has both its ends in the room at A1–B1. So A2–A3 is a line.",
      set: [[12,1]] },
    // 21
    { hint: "Suppose E2–E3 is a cross.\nNow a line has both its ends in the room at C1–D1. So E2–E3 is a line.",
      set: [[20,1]] },
    // 22
    { hint: "Lines are straight; they never turn.",
      set: [[28,2]] },
    // 23
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 24
    { hint: "Suppose F2–F3 is a cross.\nNow a line has both its ends in the room at C1–C2. So F2–F3 is a line.",
      set: [[21,1]] },
    // 25
    { hint: "Suppose A3–A4 is a line.\nNow the room at A2–A3 can not get 2 line ends. So A3–A4 is a cross.",
      set: [[23,2]] },
    // 26
    { hint: "Suppose E3–E4 is a cross.\nNow a line has both its ends in the room at C1–D1. So E3–E4 is a line.",
      set: [[31,1]] },
    // 27
    { hint: "Lines are straight; they never turn.",
      set: [[41,2]] },
    // 28
    { hint: "Suppose F3–F4 is a cross.\nNow a line has both its ends in the room at C1–C2. So F3–F4 is a line.",
      set: [[32,1]] },
    // 29
    { hint: "Suppose F4–F5 is a line.\nNow the room at A3–A4 can not get 2 line ends. So F4–F5 is a cross.",
      set: [[43,2]] },
    // 30
    { hint: "Suppose B1–C1 is a line.\nThen B1–B2 is a cross, since lines are straight; they never turn.\nNow the room at A1–B1 has more than 2 line ends. So B1–C1 is a cross.",
      set: [[2,2]] },
    // 31
    { hint: "Every cell is on a line.",
      set: [[3,1]] },
    // 32
    { hint: "Suppose C3–D3 is a line.\nThen C2–C3 and C3–C4 are crosses, since lines are straight; they never turn.\nNow the room at A2–A3 has more than 2 line ends. So C3–D3 is a cross.",
      set: [[26,2]] },
    // 33
    { hint: "Suppose C2–C3 is a cross.\nThen C3–C4 is a line, since every cell is on a line.\nNow the room at A2–A3 has more than 2 line ends. So C2–C3 is a line.",
      set: [[16,1]] },
    // 34
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 35
    { hint: "Every cell is on a line.",
      set: [[18,1]] },
    // 36
    { hint: "Suppose C3–C4 is a cross.\nNow the room at A2–A3 has more than 2 line ends. So C3–C4 is a line.",
      set: [[27,1]] },
    // 37
    { hint: "Suppose D3–D4 is a cross.\nNow a line has both its ends in the room at E1–E2. So D3–D4 is a line.",
      set: [[29,1]] },
    // 38
    { hint: "Suppose B4–B5 is a line.\nNow the room at E2–F2 can not get 1 line ends. So B4–B5 is a cross.",
      set: [[36,2]] },
    // 39
    { hint: "Every cell is on a line.",
      set: [[47,1]] },
    // 40
    { hint: "Lines are straight; they never turn.",
      set: [[55,2]] },
    // 41
    { hint: "Every cell is on a line.",
      set: [[45,1]] },
    // 42
    { hint: "Lines are straight; they never turn.",
      set: [[56,2]] },
    // 43
    { hint: "Suppose E4–E5 is a line.\nNow the room at F2–F3 can not get 1 line ends. So E4–E5 is a cross.",
      set: [[42,2]] },
    // 44
    { hint: "Suppose C5–C6 is a line.\nNow the room at B3–C3 can not get 3 line ends. So C5–C6 is a cross.",
      set: [[49,2]] },
    // 45
    { hint: "Every cell is on a line.",
      set: [[57,1]] },
    // 46
    { hint: "Lines are straight; they never turn.",
      set: [[51,2]] },
    // 47
    { hint: "Suppose D6–E6 is a cross.\nNow a line has both its ends in the room at F3–F4. So D6–E6 is a line.",
      set: [[58,1]] },
    // 48
    { hint: "Lines are straight; they never turn.",
      set: [[53,2]] },
    // 49
    { hint: "Every cell is on a line.",
      set: [[52,1]] },
    // 50
    { hint: "Lines are straight; they never turn.",
      set: [[54,2]] },
    // 51
    { hint: "Every cell is on a line.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
