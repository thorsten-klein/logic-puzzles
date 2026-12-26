// Detour, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDUwNTAyMDYwNjA2MDUwNTAyMDIwMjA0MDUwNTA0MDQwNDA0MDQwNDA0MDQwNDA0MDQwNDA0MDQwNDA0MDMwMDAxMDEwMTAxIiwiYyI6Ii0xLC0xLC0xLC0xLDAsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Suppose E2–F2 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 7
    { hint: "Suppose E3–F3 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 9
    { hint: "Suppose E4–F4 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose A5–B5 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 14
    { hint: "Suppose A4–B4 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 16
    { hint: "Suppose E2–E3 gets a cross.\nNow the room with the cell at F2 has more than 0 turns. So E2–E3 gets a line.",
      set: [[40,1]] },
    // 17
    { hint: "Suppose D3–E3 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 19
    { hint: "Suppose D4–E4 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 21
    { hint: "Suppose D5–E5 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[57,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 30
    { hint: "Suppose C5–D5 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 32
    { hint: "Suppose C4–D4 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 34
    { hint: "Suppose C3–D3 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 37
    { hint: "Suppose C2–C3 gets a cross.\nNow the room with the cell at F2 has more than 0 turns. So C2–C3 gets a line.",
      set: [[38,1]] },
    // 38
    { hint: "Suppose B3–C3 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 40
    { hint: "Suppose B4–C4 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[43,1],[49,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 43
    { hint: "Suppose B5–C5 gets a line.\nNow the room with the cell at F2 has more than 0 turns. So B5–C5 gets a cross.",
      set: [[21,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[31,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
