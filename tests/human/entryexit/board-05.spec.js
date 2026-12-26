// EntryExit, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjoxMCwiZyI6IjBuMG4wbjBuMG8wbzBvMG8wcDBwMG4wbTBtMG0wbDBsMGwwbDBrMHAwaTBpMGowajBqMGowajBrMGswMDBpMGkwaTBoMGgwaDBnMGcwZjAwMGEwYTBhMGEwYTBiMGYwZjBmMDAwYTBjMGMwYjBiMGIwZjAxMDEwMDA5MGMwYzBjMGMwZDBmMDEwMjAyMDkwNjA1MDUwNTBkMGUwMTAyMDIwODA2MDYwNzA1MGQwZTAxMDIwMjA4MDgwNzA3MDUwNTA0MDQwMzAzIiwicHJlc2V0IjoiMDAxMDAxMTAwMTAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAxMDAwMDAxMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[90,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[99,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[110,1]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[130,1],[140,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[81,1],[170,1]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[89,1],[179,1]] },
    // 9
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[54,2],[131,2],[132,2],[143,2],[144,2],[151,2],[152,2],[153,2],[154,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[46,1],[141,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[91,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 19
    { hint: "Suppose I2–J2 gets a line.\nThen G3–H3, I3–J3, I1–I2, H2–H3, H3–H4 and I3–I4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H3. So I2–J2 gets a cross.",
      set: [[17,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 21
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[26,2],[35,2],[44,2],[149,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[62,1],[159,1]] },
    // 26
    { hint: "Suppose F6–G6 gets a line.\nThen E5–F5, F5–G5, F4–F5, D5–D6, E5–E6 and F6–F7 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F5. So F6–G6 gets a cross.",
      set: [[50,2]] },
    // 27
    { hint: "Suppose G6–H6 gets a line.\nThen G7–H7, H7–I7, G8–H8, H8–I8, G9–H9, H9–I9, H5–H6, I5–I6, I6–I7 and H9–H10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H9. So G6–H6 gets a cross.",
      set: [[51,2]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[136,1],[146,1]] },
    // 29
    { hint: "Suppose F7–G7 gets a line.\nThen E8–F8, F8–G8, E9–F9, F9–G9, F6–F7 and F9–F10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F9. So F7–G7 gets a cross.",
      set: [[59,2]] },
    // 30
    { hint: "Suppose G7–H7 gets a line.\nThen H7–I7, G8–H8, H8–I8, G9–H9, H9–I9, H5–H6, I5–I6, I6–I7 and H9–H10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H9. So G7–H7 gets a cross.",
      set: [[60,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[156,1]] },
    // 32
    { hint: "Suppose H7–I7 gets a line.\nThen G8–H8, H8–I8, G9–H9, H9–I9, H5–H6, I5–I6, I6–I7 and H9–H10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H9. So H7–I7 gets a cross.",
      set: [[61,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[147,1],[157,1]] },
    // 34
    { hint: "Suppose E8–F8 gets a line.\nThen F8–G8, E9–F9, F9–G9, F6–F7 and F9–F10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F9. So E8–F8 gets a cross.",
      set: [[67,2]] },
    // 35
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[66,1],[164,1]] },
    // 36
    { hint: "Suppose F8–G8 gets a line.\nThen E9–F9, F9–G9, F6–F7 and F9–F10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F9. So F8–G8 gets a cross.",
      set: [[68,2]] },
    // 37
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[155,1],[165,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[145,2]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[135,1]] },
    // 40
    { hint: "Suppose G8–H8 gets a line.\nThen H8–I8, G9–H9, H9–I9, H5–H6, I5–I6, I6–I7 and H9–H10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H9. So G8–H8 gets a cross.",
      set: [[69,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[166,1]] },
    // 42
    { hint: "Suppose H8–I8 gets a line.\nThen G9–H9, H9–I9, H5–H6, I5–I6, I6–I7 and H9–H10 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H9. So H8–I8 gets a cross.",
      set: [[70,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[167,1]] },
    // 44
    { hint: "Suppose F1–F2 gets a line.\nThen D2–E2, E1–E2, H1–H2, E2–E3, F2–F3, G2–G3 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So F1–F2 gets a cross.",
      set: [[95,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 46
    { hint: "Suppose H1–H2 gets a line.\nThen D2–E2, E1–E2, E2–E3, F2–F3, G2–G3 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So H1–H2 gets a cross.",
      set: [[97,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 50
    { hint: "Suppose B2–B3 gets a line.\nThen D2–E2, D1–D2, C2–C3 and D2–D3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at D2. So B2–B3 gets a cross.",
      set: [[101,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 52
    { hint: "Suppose C2–C3 gets a line.\nThen D2–E2, D1–D2 and D2–D3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at D2. So C2–C3 gets a cross.",
      set: [[102,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[93,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 57
    { hint: "Suppose E2–F2 gets a cross.\nThen E2–E3 and D2–E2 get a line: the loop must pass through the cell at E2, and only these sides are open.\nNow the loop crosses a region border too often. So E2–F2 gets a line.",
      set: [[13,1]] },
    // 58
    { hint: "Suppose F2–F3 gets a line.\nThen D2–E2, E2–E3, G2–G3 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at E2. So F2–F3 gets a cross.",
      set: [[105,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 60
    { hint: "Suppose G2–G3 gets a line.\nThen D2–E2, E2–E3 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at E2. So G2–G3 gets a cross.",
      set: [[106,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 63
    { hint: "Suppose H3–I3 gets a cross.\nThen H3–H4 and G3–H3 get a line: the loop must pass through the cell at H3, and only these sides are open.\nNow the loop crosses a region border too often. So H3–I3 gets a line.",
      set: [[25,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[118,2]] },
    // 65
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[128,1]] },
    // 66
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[41,2],[126,2],[127,2],[137,2],[138,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[148,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 72
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[71,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[168,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[169,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 76
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[178,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2],[177,2]] },
    // 79
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[88,1]] },
    // 80
    { hint: "Suppose G4–H4 gets a cross.\nThen G3–G4 and F4–G4 get a line: the loop must pass through the cell at G4, and only these sides are open.\nNow the loop crosses a region border too often. So G4–H4 gets a line.",
      set: [[33,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 83
    { hint: "Suppose D2–D3 gets a line.\nThen B3–C3, E2–E3, C3–C4, D3–D4, E3–E4, F3–F4 and G3–G4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So D2–D3 gets a cross.",
      set: [[103,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 86
    { hint: "Suppose D3–D4 gets a line.\nThen B3–C3, C3–C4, E3–E4, F3–F4 and G3–G4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So D3–D4 gets a cross.",
      set: [[113,2]] },
    // 87
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[21,1]] },
    // 88
    { hint: "Suppose E3–E4 gets a line.\nThen B3–C3, C3–C4, F3–F4 and G3–G4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So E3–E4 gets a cross.",
      set: [[114,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 90
    { hint: "Suppose F3–F4 gets a line.\nThen B3–C3, C3–C4 and G3–G4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So F3–F4 gets a cross.",
      set: [[115,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 94
    { hint: "Suppose A4–A5 gets a line.\nThen E5–F5, B4–B5, C4–C5, D4–D5, E4–E5, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E5. So A4–A5 gets a cross.",
      set: [[120,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 97
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[111,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2]] },
    // 100
    { hint: "Suppose B4–B5 gets a line.\nThen E5–F5, C4–C5, D4–D5, E4–E5, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E5. So B4–B5 gets a cross.",
      set: [[121,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 103
    { hint: "Suppose C4–C5 gets a line.\nThen E5–F5, D4–D5, E4–E5, D5–D6 and E5–E6 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E5. So C4–C5 gets a cross.",
      set: [[122,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 106
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[123,2],[124,2],[125,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 110
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[133,2],[134,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 113
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[176,2]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 115
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2],[175,2]] },
    // 116
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[85,1],[86,1]] },
    // 117
    { hint: "Suppose C8–D8 gets a cross.\nThen C8–C9 and B8–C8 get a line: the loop must pass through the cell at C8, and only these sides are open.\nNow the loop crosses a region border too often. So C8–D8 gets a line.",
      set: [[65,1]] },
    // 118
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[163,2]] },
    // 119
    { hint: "Suppose D9–E9 gets a line.\nThen B8–C8, D10–E10 and C8–C9 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C8. So D9–E9 gets a cross.",
      set: [[75,2]] },
    // 120
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[74,1],[173,1]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[174,1]] },
    // 122
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 123
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 124
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[172,2]] },
    // 125
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 126
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[171,2]] },
    // 127
    { hint: "Suppose A8–B8 gets a line.\nThen B8–C8, A9–B9 and C8–C9 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C8. So A8–B8 gets a cross.",
      set: [[63,2]] },
    // 128
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 129
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[64,1],[161,1]] },
    // 130
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[162,2]] },
    // 131
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 132
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
