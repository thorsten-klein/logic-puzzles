// Moonsun, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NywiZyI6IjAwMDAwMDA1MDQwNDA0MDAwMDAwMDUwNTA0MDQwMTAxMDAwNTA1MDQwNDAxMDEwNTA1MDUwNDA0MDEwMTA1MDUwNTA0MDQwMTAxMDIwNTA1MDQwNDAxMDIwMjAyMDIwMzAzIiwibSI6IjAwMDEwMDAyMjEwMTAyMDAwMDAwMTEwMjAwMTAxMjAwMDIxMjAwMTAwMDAxMDAwMDIifX0',
  steps: [
    // 1
    { hint: "Suppose B2–C2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So B2–C2 gets a cross.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose A5–B5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A3. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 3
    { hint: "Suppose F5–G5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So F5–G5 gets a cross.",
      set: [[29,2]] },
    // 4
    { hint: "Suppose C6–D6 gets a line.\nNow the loop goes from one room with suns right into another one. So C6–D6 gets a cross.",
      set: [[32,2]] },
    // 5
    { hint: "Suppose G2–G3 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So G2–G3 gets a cross.",
      set: [[55,2]] },
    // 6
    { hint: "Suppose F4–F5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So F4–F5 gets a cross.",
      set: [[68,2]] },
    // 7
    { hint: "Suppose A5–A6 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A3. So A5–A6 gets a cross.",
      set: [[70,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 9
    { hint: "Suppose A4–B4 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A3. So A4–B4 gets a cross.",
      set: [[18,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 11
    { hint: "Suppose B4–C4 gets a line.\nNow the loop goes from one room with moons right into another one. So B4–C4 gets a cross.",
      set: [[19,2]] },
    // 12
    { hint: "Suppose A2–A3 gets a line.\nNow the loop goes from one room with moons right into another one. So A2–A3 gets a cross.",
      set: [[49,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 14
    { hint: "Suppose B2–B3 gets a line.\nNow the loop goes from one room with moons right into another one. So B2–B3 gets a cross.",
      set: [[50,2]] },
    // 15
    { hint: "Suppose D6–D7 gets a line.\nNow the loop goes from one room with suns right into another one. So D6–D7 gets a cross.",
      set: [[80,2]] },
    // 16
    { hint: "Suppose A6–B6 gets a cross.\nThen A6–A7 gets a cross: the loop can not pass through the cell at A6: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A3. So A6–B6 gets a line.",
      set: [[30,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 19
    { hint: "Suppose F7–G7 gets a cross.\nThen G6–G7 gets a cross: the loop can not pass through the cell at G7: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at F7. So F7–G7 gets a line.",
      set: [[41,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 23
    { hint: "Suppose F2–G2 gets a line.\nNow the loop goes from one room with moons right into another one. So F2–G2 gets a cross.",
      set: [[11,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 26
    { hint: "Suppose D1–E1 gets a line.\nNow the loop goes from one room with suns right into another one. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 27
    { hint: "Suppose E2–F2 gets a line.\nNow the loop goes from one room with suns right into another one. So E2–F2 gets a cross.",
      set: [[10,2]] },
    // 28
    { hint: "Suppose E5–F5 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 30
    { hint: "Suppose E1–E2 gets a line.\nNow the loop goes from one room with suns right into another one. So E1–E2 gets a cross.",
      set: [[46,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 34
    { hint: "Suppose F3–G3 gets a cross.\nThen G3–G4 gets a cross: the loop can not pass through the cell at G3: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So F3–G3 gets a line.",
      set: [[17,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 36
    { hint: "Suppose G4–G5 gets a cross.\nThen G5–G6 gets a cross: the loop can not pass through the cell at G5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So G4–G5 gets a line.",
      set: [[69,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 40
    { hint: "Suppose E4–F4 gets a cross.\nThen F3–F4 gets a cross: the loop can not pass through the cell at F4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at E1. So E4–F4 gets a line.",
      set: [[22,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 43
    { hint: "Suppose C1–D1 gets a line.\nNow the loop goes from one room with suns right into another one. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 45
    { hint: "Suppose D2–E2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at D1. So D2–E2 gets a cross.",
      set: [[9,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 47
    { hint: "Suppose B5–C5 gets a line.\nNow the loop goes from one room with moons right into another one. So B5–C5 gets a cross.",
      set: [[25,2]] },
    // 48
    { hint: "Suppose D6–E6 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at D1. So D6–E6 gets a cross.",
      set: [[33,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 50
    { hint: "Suppose E6–F6 gets a line.\nNow the loop enters the room with the cell at E1 twice. So E6–F6 gets a cross.",
      set: [[34,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 53
    { hint: "Suppose B6–C6 gets a line.\nNow the loop enters the room with the cell at C6 twice. So B6–C6 gets a cross.",
      set: [[31,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 58
    { hint: "Suppose A2–B2 gets a line.\nNow the loop goes from one room with moons right into another one. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 64
    { hint: "Suppose C5–C6 gets a line.\nNow the loop enters the room with the cell at C6 twice. So C5–C6 gets a cross.",
      set: [[72,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 70
    { hint: "Suppose C2–D2 gets a cross.\nThen C2–C3 gets a cross: the loop can not pass through the cell at C2: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So C2–D2 gets a line.",
      set: [[8,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[58,2]] },
    // 74
    { hint: "Suppose C4–D4 gets a cross.\nThen C4–C5 gets a cross: the loop can not pass through the cell at C4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at D1. So C4–D4 gets a line.",
      set: [[20,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[66,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[60,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
