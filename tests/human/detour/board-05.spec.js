// Detour, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDYwNjA0MDQwMjAyMDUwNjA2MDQwMjAyMDUwNjAzMDMwMjAyMDAwNjAzMDMwMjAyMDAwMDAzMDMwMjAyMDAwMDAzMDMwMjAxIiwiYyI6Ii0xLC0xLDMsLTEsLTEsLTEsMSJ9fQ',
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
    { hint: "Suppose B1–C1 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "Suppose A2–B2 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So A2–B2 gets a line.",
      set: [[5,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[42,1]] },
    // 10
    { hint: "Suppose B2–C2 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So B2–C2 gets a line.",
      set: [[6,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 14
    { hint: "Suppose C2–D2 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So C2–D2 gets a line.",
      set: [[7,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 19
    { hint: "Suppose B3–C3 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So B3–C3 gets a line.",
      set: [[11,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 21
    { hint: "Suppose A4–B4 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So A4–B4 gets a line.",
      set: [[15,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 26
    { hint: "Suppose B4–C4 gets a cross.\nNow the room with the cell at A1 has more than 1 turns. So B4–C4 gets a line.",
      set: [[16,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[44,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 33
    { hint: "Suppose E2–E3 gets a cross.\nThen D2–E2 and E2–F2 get a line: the loop must pass through the cell at E2, and only these sides are open.\nNow the loop closes too early. So E2–E3 gets a line.",
      set: [[40,1]] },
    // 34
    { hint: "Suppose E2–F2 gets a line.\nThen F2–F3 gets a cross: the cell at F2 already has two lines. No more lines can touch it.\nNow the room with the cell at E1 has more than 3 turns. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 40
    { hint: "Suppose F4–F5 gets a cross.\nNow the room with the cell at E1 has more than 3 turns. So F4–F5 gets a line.",
      set: [[53,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 43
    { hint: "Suppose E3–E4 gets a cross.\nNow the room with the cell at E1 has more than 3 turns. So E3–E4 gets a line.",
      set: [[46,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 46
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 49
    { hint: "Suppose E4–E5 gets a cross.\nNow the room with the cell at E1 has more than 3 turns. So E4–E5 gets a line.",
      set: [[52,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
