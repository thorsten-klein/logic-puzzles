// Moonsun, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NywiZyI6IjAwMDAwNzA3MDcwNzA1MDAwMDA0MDQwNjA2MDUwMTAwMDQwNDA2MDYwNTAxMDEwMzA0MDQwNDA1MDEwMzAzMDQwNDA1MDUwMjAyMDMwNDA0MDQwNTAzMDMwMzAzMDQwNDA1IiwibSI6IjAwMjAwMDAwMTAwMDAyMjIwMDEwMDAwMDAwMDIwMjAxMjEwMTAwMjAwMDAwMDAwMjAifX0',
  steps: [
    // 1
    { hint: "Suppose A3–B3 gets a line.\nNow the loop goes from one room with moons right into another one. So A3–B3 gets a cross.",
      set: [[12,2]] },
    // 2
    { hint: "Suppose B4–C4 gets a line.\nNow the loop goes from one room with moons right into another one. So B4–C4 gets a cross.",
      set: [[19,2]] },
    // 3
    { hint: "Suppose A5–B5 gets a line.\nNow the loop goes from one room with moons right into another one. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 4
    { hint: "Suppose D5–E5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So D5–E5 gets a cross.",
      set: [[27,2]] },
    // 5
    { hint: "Suppose C6–D6 gets a line.\nNow the loop goes from one room with moons right into another one. So C6–D6 gets a cross.",
      set: [[32,2]] },
    // 6
    { hint: "Suppose B2–B3 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B2–B3 gets a cross.",
      set: [[50,2]] },
    // 7
    { hint: "Suppose B3–B4 gets a line.\nNow the loop goes from one room with moons right into another one. So B3–B4 gets a cross.",
      set: [[57,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose B4–B5 gets a line.\nNow the loop goes from one room with moons right into another one. So B4–B5 gets a cross.",
      set: [[64,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 11
    { hint: "Suppose D5–D6 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So D5–D6 gets a cross.",
      set: [[73,2]] },
    // 12
    { hint: "Suppose D6–D7 gets a line.\nNow the loop goes from one room with moons right into another one. So D6–D7 gets a cross.",
      set: [[80,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 14
    { hint: "Suppose B2–C2 gets a line.\nNow the loop goes from one room with suns right into another one. So B2–C2 gets a cross.",
      set: [[7,2]] },
    // 15
    { hint: "Suppose D2–E2 gets a line.\nNow the loop goes from one room with suns right into another one. So D2–E2 gets a cross.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose D3–E3 gets a line.\nNow the loop goes from one room with suns right into another one. So D3–E3 gets a cross.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose E5–F5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 18
    { hint: "Suppose E7–F7 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So E7–F7 gets a cross.",
      set: [[40,2]] },
    // 19
    { hint: "Suppose F7–G7 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So F7–G7 gets a cross.",
      set: [[41,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 22
    { hint: "Suppose E3–E4 gets a line.\nNow the loop goes from one room with suns right into another one. So E3–E4 gets a cross.",
      set: [[60,2]] },
    // 23
    { hint: "Suppose F3–F4 gets a line.\nNow the loop goes from one room with suns right into another one. So F3–F4 gets a cross.",
      set: [[61,2]] },
    // 24
    { hint: "Suppose E4–E5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So E4–E5 gets a cross.",
      set: [[67,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 26
    { hint: "Suppose F4–F5 gets a line.\nNow the loop goes from one room with suns right into another one. So F4–F5 gets a cross.",
      set: [[68,2]] },
    // 27
    { hint: "Suppose F5–F6 gets a line.\nNow the loop goes from one room with suns right into another one. So F5–F6 gets a cross.",
      set: [[75,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 29
    { hint: "Suppose F1–G1 gets a line.\nNow the loop goes from one room with moons right into another one. So F1–G1 gets a cross.",
      set: [[5,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 31
    { hint: "Suppose A2–B2 gets a cross.\nThen B1–B2 gets a cross: the loop can not pass through the cell at B2: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So A2–B2 gets a line.",
      set: [[6,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 33
    { hint: "Suppose F2–G2 gets a cross.\nThen G2–G3 gets a cross: the loop can not pass through the cell at G2: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at G1. So F2–G2 gets a line.",
      set: [[11,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 35
    { hint: "Suppose A1–B1 gets a line.\nThen A1–A2 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 42
    { hint: "Suppose E3–F3 gets a cross.\nThen E2–E3 gets a cross: the loop can not pass through the cell at E3: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at E2. So E3–F3 gets a line.",
      set: [[16,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 44
    { hint: "Suppose B5–C5 gets a cross.\nThen B5–B6 gets a cross: the loop can not pass through the cell at B5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at C4. So B5–C5 gets a line.",
      set: [[25,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 46
    { hint: "Suppose B6–C6 gets a line.\nNow the loop enters the room with the cell at A6 twice. So B6–C6 gets a cross.",
      set: [[31,2]] },
    // 47
    { hint: "Suppose A6–A7 gets a line.\nNow the loop enters the room with the cell at A6 twice. So A6–A7 gets a cross.",
      set: [[77,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 52
    { hint: "Suppose C5–D5 gets a cross.\nThen D4–D5 gets a cross: the loop can not pass through the cell at D5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So C5–D5 gets a line.",
      set: [[26,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[72,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 63
    { hint: "Suppose C4–D4 gets a line.\nNow the loop enters the room with the cell at C4 twice. So C4–D4 gets a cross.",
      set: [[20,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 65
    { hint: "Suppose F4–G4 gets a cross.\nThen G3–G4 gets a cross: the loop can not pass through the cell at G4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at G1. So F4–G4 gets a line.",
      set: [[23,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[47,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 76
    { hint: "Suppose C1–C2 gets a line.\nNow the loop enters the room with the cell at C2 twice. So C1–C2 gets a cross.",
      set: [[44,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
