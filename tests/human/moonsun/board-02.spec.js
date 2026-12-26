// Moonsun, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NiwiZyI6IjAxMDEwMDAwMDAwNTAxMDEwMDAwMDAwNTAxMDEwMTAxMDAwNTAzMDEwMTAxMDEwNTAzMDMwMjAyMDEwNDAzMDQwNDA0MDQwNCIsIm0iOiIwMDAyMDIwMDAxMDAwMDAyMjAwMTIwMDAyMDAxMTEwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose D3–E3 gets a line.\nNow the loop goes from one room with moons right into another one. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 2
    { hint: "Suppose E3–F3 gets a line.\nNow the loop goes from one room with moons right into another one. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose B4–C4 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 4
    { hint: "Suppose D5–E5 gets a line.\nNow the loop goes from one room with suns right into another one. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 5
    { hint: "Suppose E5–F5 gets a line.\nNow the loop goes from one room with suns right into another one. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 6
    { hint: "Suppose D1–D2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C1. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 7
    { hint: "Suppose C5–C6 gets a line.\nNow the loop goes from one room with suns right into another one. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 8
    { hint: "Suppose D5–D6 gets a line.\nNow the loop goes from one room with suns right into another one. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 9
    { hint: "Suppose E5–E6 gets a line.\nNow the loop goes from one room with suns right into another one. So E5–E6 gets a cross.",
      set: [[58,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 11
    { hint: "Suppose A4–B4 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose E4–F4 gets a line.\nNow the loop goes from one room with moons right into another one. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 13
    { hint: "Suppose A3–A4 gets a line.\nNow the loop goes from one room with moons right into another one. So A3–A4 gets a cross.",
      set: [[42,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 15
    { hint: "Suppose B3–B4 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B3–B4 gets a cross.",
      set: [[43,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 17
    { hint: "Suppose E3–E4 gets a line.\nNow the loop goes from one room with moons right into another one. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose C1–D1 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C1. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 22
    { hint: "Suppose E1–F1 gets a cross.\nThen F1–F2 gets a cross: the loop can not pass through the cell at F1: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at F1. So E1–F1 gets a line.",
      set: [[4,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 25
    { hint: "Suppose A5–B5 gets a cross.\nThen A5–A6 gets a cross: the loop can not pass through the cell at A5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A4. So A5–B5 gets a line.",
      set: [[20,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 40
    { hint: "Suppose C5–D5 gets a cross.\nThen D4–D5 gets a cross: the loop can not pass through the cell at D5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at C5. So C5–D5 gets a line.",
      set: [[22,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 43
    { hint: "Suppose C4–D4 gets a cross.\nThen C3–C4 gets a cross: the loop can not pass through the cell at C4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So C4–D4 gets a line.",
      set: [[17,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 46
    { hint: "Suppose C3–D3 gets a cross.\nThen D2–D3 gets a cross: the loop can not pass through the cell at D3: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So C3–D3 gets a line.",
      set: [[12,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[38,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
