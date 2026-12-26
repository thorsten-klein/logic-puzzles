// Moonsun, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6OCwiZyI6IjAwMGIwYjBiMGIwYjBiMGEwMDAwMDUwYjBiMGIwOTBhMDEwMDA1MDYwNjA5MDkwYTAxMDEwNTA0MDYwOTA4MDgwMTAzMDMwNDA2MDYwNzA3MDIwMzAzMDMwMzA2MDcwNzAyMDMwMzAzMDMwMzA3MDcwMjAzMDMwMzAzMDMwNzA3IiwibSI6IjAwMDIwMDAxMTIwMTAxMjAwMDAwMDIwMDAwMjExMDAxMjIwMDAwMjAwMDIwMDIwMTEwMTAwMDAwMDEwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A2–B2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at A1. So A2–B2 gets a cross.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose B2–C2 gets a line.\nNow the loop goes from one room with moons right into another one. So B2–C2 gets a cross.",
      set: [[8,2]] },
    // 3
    { hint: "Suppose B4–C4 gets a line.\nNow the loop goes from one room with moons right into another one. So B4–C4 gets a cross.",
      set: [[22,2]] },
    // 4
    { hint: "Suppose D4–E4 gets a line.\nNow the loop goes from one room with suns right into another one. So D4–E4 gets a cross.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose A5–B5 gets a line.\nNow the loop goes from one room with moons right into another one. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 6
    { hint: "Suppose A8–B8 gets a line.\nNow the loop goes from one room with suns right into another one. So A8–B8 gets a cross.",
      set: [[49,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 8
    { hint: "Suppose D1–D2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 9
    { hint: "Suppose H3–H4 gets a line.\nNow the loop goes from one room with suns right into another one. So H3–H4 gets a cross.",
      set: [[79,2]] },
    // 10
    { hint: "Suppose B4–B5 gets a line.\nNow the loop goes from one room with moons right into another one. So B4–B5 gets a cross.",
      set: [[81,2]] },
    // 11
    { hint: "Suppose C6–C7 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B5. So C6–C7 gets a cross.",
      set: [[98,2]] },
    // 12
    { hint: "Suppose G1–H1 gets a cross.\nThen H1–H2 gets a cross: the loop can not pass through the cell at H1: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at H1. So G1–H1 gets a line.",
      set: [[6,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 14
    { hint: "Suppose C2–D2 gets a line.\nNow the loop goes from one room with suns right into another one. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 15
    { hint: "Suppose D2–E2 gets a line.\nNow the loop goes from one room with suns right into another one. So D2–E2 gets a cross.",
      set: [[10,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 17
    { hint: "Suppose E2–F2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So E2–F2 gets a cross.",
      set: [[11,2]] },
    // 18
    { hint: "Suppose F2–G2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So F2–G2 gets a cross.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose B1–B2 gets a line.\nNow the loop goes from one room with moons right into another one. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 21
    { hint: "Suppose C1–C2 gets a line.\nNow the loop goes from one room with moons right into another one. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 23
    { hint: "Suppose F1–F2 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 25
    { hint: "Suppose G1–G2 gets a line.\nNow the loop goes from one room with moons right into another one. So G1–G2 gets a cross.",
      set: [[62,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 28
    { hint: "Suppose C1–D1 gets a cross.\nThen D1–E1 gets a cross: the loop can not pass through the cell at D1: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at B1. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 36
    { hint: "Suppose A3–B3 gets a line.\nNow the loop enters the room with the cell at A1 twice. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 38
    { hint: "Suppose B3–C3 gets a line.\nNow the loop enters the room with the cell at A1 twice. So B3–C3 gets a cross.",
      set: [[15,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 43
    { hint: "Suppose G2–H2 gets a cross.\nThen G2–G3 gets a cross: the loop can not pass through the cell at G2: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at G2. So G2–H2 gets a line.",
      set: [[13,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 47
    { hint: "Suppose G4–H4 gets a cross.\nThen H4–H5 gets a cross: the loop can not pass through the cell at H4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at G4. So G4–H4 gets a line.",
      set: [[27,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 49
    { hint: "Suppose G6–H6 gets a line.\nNow the loop goes from one room with suns right into another one. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 50
    { hint: "Suppose H5–H6 gets a line.\nNow the loop goes from one room with suns right into another one. So H5–H6 gets a cross.",
      set: [[95,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[86,2]] },
    // 54
    { hint: "Suppose F6–G6 gets a line.\nNow the loop goes from one room with moons right into another one. So F6–G6 gets a cross.",
      set: [[40,2]] },
    // 55
    { hint: "Suppose A7–B7 gets a cross.\nThen A6–A7 gets a cross: the loop can not pass through the cell at A7: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at A6. So A7–B7 gets a line.",
      set: [[42,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 58
    { hint: "Suppose B7–C7 gets a line.\nNow the loop goes from one room with suns right into another one. So B7–C7 gets a cross.",
      set: [[43,2]] },
    // 59
    { hint: "Suppose C7–D7 gets a line.\nNow the loop goes from one room with suns right into another one. So C7–D7 gets a cross.",
      set: [[44,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 61
    { hint: "Suppose E6–F6 gets a line.\nNow the loop goes from one room with moons right into another one. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 62
    { hint: "Suppose F7–G7 gets a line.\nNow the loop goes from one room with moons right into another one. So F7–G7 gets a cross.",
      set: [[47,2]] },
    // 63
    { hint: "Suppose B8–C8 gets a line.\nNow the loop can not pass all moons or all suns of the room with the cell at B5. So B8–C8 gets a cross.",
      set: [[50,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 67
    { hint: "Suppose F8–G8 gets a line.\nNow the loop goes from one room with moons right into another one. So F8–G8 gets a cross.",
      set: [[54,2]] },
    // 68
    { hint: "Suppose F5–G5 gets a cross.\nNow the loop can not enter and leave the room with the cell at G5. So F5–G5 gets a line.",
      set: [[33,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 71
    { hint: "Suppose C4–C5 gets a line.\nNow the loop goes from one room with moons right into another one. So C4–C5 gets a cross.",
      set: [[82,2]] },
    // 72
    { hint: "Suppose F5–F6 gets a line.\nNow the loop goes from one room with moons right into another one. So F5–F6 gets a cross.",
      set: [[93,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 74
    { hint: "Suppose D5–E5 gets a line.\nNow the loop goes from one room with suns right into another one. So D5–E5 gets a cross.",
      set: [[31,2]] },
    // 75
    { hint: "Suppose D3–D4 gets a line.\nNow the loop goes from one room with suns right into another one. So D3–D4 gets a cross.",
      set: [[75,2]] },
    // 76
    { hint: "Suppose C4–D4 gets a cross.\nThen C3–C4 gets a cross: the loop can not pass through the cell at C4: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at C2. So C4–D4 gets a line.",
      set: [[23,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 81
    { hint: "Suppose E3–F3 gets a line.\nNow the loop enters the room with the cell at D3 twice. So E3–F3 gets a cross.",
      set: [[18,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 83
    { hint: "Suppose E4–F4 gets a line.\nNow the loop enters the room with the cell at D3 twice. So E4–F4 gets a cross.",
      set: [[25,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 85
    { hint: "Suppose F4–F5 gets a line.\nNow the loop enters the room with the cell at D3 twice. So F4–F5 gets a cross.",
      set: [[85,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 88
    { hint: "Suppose F3–G3 gets a cross.\nThen F3–F4 gets a cross: the loop can not pass through the cell at F3: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at G2. So F3–G3 gets a line.",
      set: [[19,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 92
    { hint: "Suppose B5–C5 gets a cross.\nThen B5–B6 gets a cross: the loop can not pass through the cell at B5: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at B5. So B5–C5 gets a line.",
      set: [[29,1]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 95
    { hint: "Suppose C6–D6 gets a cross.\nThen C5–C6 gets a cross: the loop can not pass through the cell at C6: it has only one open side.\nNow the loop can not pass all moons or all suns of the room with the cell at B5. So C6–D6 gets a line.",
      set: [[37,1]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
