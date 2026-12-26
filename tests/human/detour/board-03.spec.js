// Detour, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDEwMTAxMDEwNTA1MDEwMTAxMDEwNTA1MDEwNDA0MDQwNDA0MDIwNDA0MDQwNDAwMDIwNjA2MDAwMDAwMDIwNjA2MDYwMzAzIiwiYyI6IjAsMiwtMSwtMSwyLC0xLC0xIiwicHJlc2V0IjoiMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 6
    { hint: "Suppose B1–C1 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 8
    { hint: "Suppose C1–D1 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 10
    { hint: "Suppose B2–C2 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So B2–C2 gets a line.",
      set: [[6,1]] },
    // 11
    { hint: "Suppose E5–F5 gets a line.\nNow the room with the cell at F4 has more than 0 turns. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 13
    { hint: "Suppose E4–F4 gets a line.\nNow the room with the cell at F4 has more than 0 turns. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 16
    { hint: "Suppose A2–A3 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So A2–A3 gets a line.",
      set: [[36,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 19
    { hint: "Suppose D1–E1 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 23
    { hint: "Suppose C2–D2 gets a cross.\nNow the room with the cell at A1 has more than 2 turns. So C2–D2 gets a line.",
      set: [[7,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 26
    { hint: "Suppose A3–B3 gets a line.\nNow the room with the cell at A1 has more than 2 turns. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 28
    { hint: "Suppose E4–E5 gets a cross.\nNow the room with the cell at F4 has more than 0 turns. So E4–E5 gets a line.",
      set: [[52,1]] },
    // 29
    { hint: "Suppose D5–E5 gets a line.\nNow the room with the cell at F4 has more than 0 turns. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[57,1]] },
    // 33
    { hint: "Suppose C5–D5 gets a line.\nNow the room with the cell at F4 has more than 0 turns. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 35
    { hint: "Suppose C3–D3 gets a cross.\nThen C3–C4 and B3–C3 get a line: the loop must pass through the cell at C3, and only these sides are open.\nNow the room with the cell at B3 has more than 2 turns. So C3–D3 gets a line.",
      set: [[12,1]] },
    // 36
    { hint: "Suppose D4–E4 gets a line.\nThen E3–E4 gets a cross: the cell at E4 already has two lines. No more lines can touch it.\nNow the room with the cell at B3 has more than 2 turns. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 41
    { hint: "Suppose B3–C3 gets a line.\nThen C3–C4 gets a cross: the cell at C3 already has two lines. No more lines can touch it.\nNow the room with the cell at B3 has more than 2 turns. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 47
    { hint: "Suppose B4–C4 gets a line.\nNow the room with the cell at B3 has more than 2 turns. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
