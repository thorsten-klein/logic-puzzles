// Endorain, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjYsImciOiIwYjAxMGEwNDA4MDgwYjBiMGEwMjA4MDgwYjBiMGEwMjA4MDYwYjAzMGEwNzA5MDUwMDA3MDcwNzA5MDUwMDA3MDcwOTA5MDUiLCJjIjoiLTEsLTEsMCwwLDEsMywtMSw2LC0xLDMsMiwzIiwicHJlc2V0IjoiMTAxMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDIwIn19',
  steps: [
    // 1
    { hint: "Lines are straight; they never turn.",
      set: [[1,2]] },
    // 2
    { hint: "A line passes a cell at most once.",
      set: [[3,2]] },
    // 3
    { hint: "Lines are straight; they never turn.",
      set: [[5,2]] },
    // 4
    { hint: "Lines are straight; they never turn.",
      set: [[4,2]] },
    // 5
    { hint: "Lines are straight; they never turn.",
      set: [[6,2]] },
    // 6
    { hint: "Lines are straight; they never turn.",
      set: [[15,2]] },
    // 7
    { hint: "Lines are straight; they never turn.",
      set: [[17,2]] },
    // 8
    { hint: "Lines are straight; they never turn.",
      set: [[24,2]] },
    // 9
    { hint: "Lines are straight; they never turn.",
      set: [[26,2]] },
    // 10
    { hint: "Lines are straight; they never turn.",
      set: [[35,2]] },
    // 11
    { hint: "Lines are straight; they never turn.",
      set: [[37,2]] },
    // 12
    { hint: "Lines are straight; they never turn.",
      set: [[40,2]] },
    // 13
    { hint: "Lines are straight; they never turn.",
      set: [[51,2]] },
    // 14
    { hint: "Lines are straight; they never turn.",
      set: [[42,2]] },
    // 15
    { hint: "Lines are straight; they never turn.",
      set: [[53,2]] },
    // 16
    { hint: "Every cell is on a line.",
      set: [[57,1]] },
    // 17
    { hint: "Lines are straight; they never turn.",
      set: [[49,2]] },
    // 18
    { hint: "Every cell is on a line.",
      set: [[59,1]] },
    // 19
    { hint: "Lines are straight; they never turn.",
      set: [[54,2]] },
    // 20
    { hint: "Suppose D2–D3 is a cross.\nNow the room at E1–E2 has more than 0 line ends. So D2–D3 is a line.",
      set: [[18,1]] },
    // 21
    { hint: "Lines are straight; they never turn.",
      set: [[28,2]] },
    // 22
    { hint: "Suppose D3–D4 is a cross.\nNow the room at E1–E2 has more than 0 line ends. So D3–D4 is a line.",
      set: [[29,1]] },
    // 23
    { hint: "Lines are straight; they never turn.",
      set: [[39,2]] },
    // 24
    { hint: "Suppose C5–D5 is a line.\nNow the room at F2–F3 can not get 6 line ends. So C5–D5 is a cross.",
      set: [[48,2]] },
    // 25
    { hint: "Suppose B6–C6 is a line.\nNow the room at F2–F3 can not get 6 line ends. So B6–C6 is a cross.",
      set: [[56,2]] },
    // 26
    { hint: "Suppose B2–C2 is a line.\nThen C2–C3 is a cross, since lines are straight; they never turn.\nNow the room at B1–C1 has more than 2 line ends. So B2–C2 is a cross.",
      set: [[13,2]] },
    // 27
    { hint: "Every cell is on a line.",
      set: [[16,1]] },
    // 28
    { hint: "Suppose C4–C5 is a cross.\nNow a line has both its ends in the room at E1–F1. So C4–C5 is a line.",
      set: [[38,1]] },
    // 29
    { hint: "Lines are straight; they never turn.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose E1–F1 is a line.\nThen E1–E2 and F1–F2 are crosses, since lines are straight; they never turn.\nNow a line has both its ends in the room at C1–D1. So E1–F1 is a cross.",
      set: [[8,2]] },
    // 31
    { hint: "Every cell is on a line.",
      set: [[9,1]] },
    // 32
    { hint: "Every cell is on a line.",
      set: [[10,1]] },
    // 33
    { hint: "Lines are straight; they never turn.",
      set: [[19,2]] },
    // 34
    { hint: "Suppose E2–E3 is a cross.\nNow a line has both its ends in the room at C1–D1. So E2–E3 is a line.",
      set: [[20,1]] },
    // 35
    { hint: "Lines are straight; they never turn.",
      set: [[30,2]] },
    // 36
    { hint: "Suppose F2–F3 is a cross.\nNow a line has both its ends in the room at C1–C2. So F2–F3 is a line.",
      set: [[21,1]] },
    // 37
    { hint: "Suppose E3–E4 is a cross.\nNow a line has both its ends in the room at C1–D1. So E3–E4 is a line.",
      set: [[31,1]] },
    // 38
    { hint: "Lines are straight; they never turn.",
      set: [[41,2]] },
    // 39
    { hint: "Suppose E5–F5 is a cross.\nNow the room at A3–B3 has more than 3 line ends. So E5–F5 is a line.",
      set: [[52,1]] },
    // 40
    { hint: "Lines are straight; they never turn.",
      set: [[43,2]] },
    // 41
    { hint: "Every cell is on a line.",
      set: [[32,1]] },
    // 42
    { hint: "Suppose A2–B2 is a line.\nThen A2–A3 and B2–B3 are crosses, since lines are straight; they never turn.\nNow a line has both its ends in the room at D1–E1. So A2–B2 is a cross.",
      set: [[11,2]] },
    // 43
    { hint: "Every cell is on a line.",
      set: [[12,1]] },
    // 44
    { hint: "Every cell is on a line.",
      set: [[14,1]] },
    // 45
    { hint: "Lines are straight; they never turn.",
      set: [[22,2]] },
    // 46
    { hint: "Suppose A3–A4 is a cross.\nNow a line has both its ends in the room at D1–E1. So A3–A4 is a line.",
      set: [[23,1]] },
    // 47
    { hint: "Lines are straight; they never turn.",
      set: [[33,2]] },
    // 48
    { hint: "Suppose B3–B4 is a cross.\nNow a line has both its ends in the room at D1–D2. So B3–B4 is a line.",
      set: [[25,1]] },
    // 49
    { hint: "Suppose A4–A5 is a cross.\nNow a line has both its ends in the room at D1–E1. So A4–A5 is a line.",
      set: [[34,1]] },
    // 50
    { hint: "Lines are straight; they never turn.",
      set: [[44,2]] },
    // 51
    { hint: "Suppose B4–B5 is a cross.\nNow the room at E2–F2 has more than 0 line ends. So B4–B5 is a line.",
      set: [[36,1]] },
    // 52
    { hint: "Suppose B5–B6 is a line.\nNow the room at F2–F3 can not get 6 line ends. So B5–B6 is a cross.",
      set: [[47,2]] },
    // 53
    { hint: "Every cell is on a line.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
