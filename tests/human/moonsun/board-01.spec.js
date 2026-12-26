// Moonsun, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NSwiZyI6IjAwMDMwMzAzMDMwMDAwMDMwMzAzMDAwMDAyMDIwMzAwMDEwMjAxMDEwMDAxMDEwMTAxIiwibSI6IjEwMDAxMDIwMjAwMDAyMTIwMTAxMDAwMjAifX0',
  steps: [
    // 1
    { hint: "Suppose D2–D3 gets a line.\nNow the loop goes from one room with moons right into another one. So D2–D3 gets a cross.",
      set: [[28,2]] },
    // 2
    { hint: "Suppose E3–E4 gets a line.\nNow the loop goes from one room with suns right into another one. So E3–E4 gets a cross.",
      set: [[34,2]] },
    // 3
    { hint: "Suppose D5–E5 gets a line.\nThen E4–E5 gets a line: the line must go on, and this is its only way out.\nNow the loop can not pass all moons or all suns of the room with the cell at B4. So D5–E5 gets a cross.",
      set: [[19,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 6
    { hint: "Suppose A4–B4 gets a line.\nNow the loop goes from one room with moons right into another one. So A4–B4 gets a cross.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose D3–D4 gets a line.\nNow the loop goes from one room with moons right into another one. So D3–D4 gets a cross.",
      set: [[33,2]] },
    // 8
    { hint: "Suppose A5–B5 gets a line.\nThen A4–A5 gets a line: the line must go on, and this is its only way out.\nNow the loop goes from one room with moons right into another one. So A5–B5 gets a cross.",
      set: [[16,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 11
    { hint: "Suppose A2–B2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose B2–C2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B2–C2 gets a cross.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose B1–B2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B1–B2 gets a cross.",
      set: [[21,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 15
    { hint: "Suppose A1–B1 gets a cross.\nThen A1–A2 gets a cross: the loop can not pass through the cell at A1: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So A1–B1 gets a line.",
      set: [[0,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 20
    { hint: "Suppose D1–E1 gets a line.\nNow the loop goes from one room with suns right into another one. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 22
    { hint: "Suppose D3–E3 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So D3–E3 gets a cross.",
      set: [[11,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 26
    { hint: "Suppose B3–C3 gets a line.\nNow the loop goes from one room with suns right into another one. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 28
    { hint: "Suppose C2–C3 gets a cross.\nNow the loop can not enter and leave the room with the cell at B1. So C2–C3 gets a line.",
      set: [[27,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose C2–D2 gets a cross.\nThen D1–D2 gets a cross: the loop can not pass through the cell at D2: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So C2–D2 gets a line.",
      set: [[6,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 34
    { hint: "Suppose C5–D5 gets a cross.\nThen D4–D5 gets a cross: the loop can not pass through the cell at D5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at B4. So C5–D5 gets a line.",
      set: [[18,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[37,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
