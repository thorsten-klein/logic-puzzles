// EntryExit, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo4LCJnIjoiMDQwNDA1MDUwNTA1MDYwNjA0MDEwMTBjMGIwNTA2MDYwNDAxMDAwYzBiMDYwNjA3MDQwMTAwMGMwYjBiMGEwNzA0MDEwMDBkMDkwOTBhMDcwMzAxMDAwZDA5MDkwYTA3MDMwMjAwMGQwODA5MGEwNzAyMDIwMDBkMDgwODA4MDcifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 5
    { hint: "Suppose G4–H4 gets a line.\nThen G3–H3, G5–H5, G6–H6, G7–H7 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H3. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[79,1],[87,1]] },
    // 7
    { hint: "Suppose G5–H5 gets a line.\nThen G3–H3, G6–H6, G7–H7 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at H3. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 9
    { hint: "Suppose G6–H6 gets a line.\nThen G3–H3, G7–H7 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at H3. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 12
    { hint: "Suppose B8–C8 gets a line.\nThen A7–B7, B7–C7 and B6–B7 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at B7. So B8–C8 gets a cross.",
      set: [[50,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[106,1]] },
    // 15
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[42,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 17
    { hint: "Suppose B4–C4 gets a line.\nThen B3–C3, C3–D3, C4–D4, B5–C5, C5–D5, B6–C6, C6–D6, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So B4–C4 gets a cross.",
      set: [[22,2]] },
    // 18
    { hint: "Suppose C4–D4 gets a line.\nThen B3–C3, C3–D3, B5–C5, C5–D5, B6–C6, C6–D6, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at C3. So C4–D4 gets a cross.",
      set: [[23,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[74,1],[82,1]] },
    // 20
    { hint: "Suppose B5–C5 gets a line.\nThen B3–C3, C3–D3, C5–D5, B6–C6, C6–D6, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So B5–C5 gets a cross.",
      set: [[29,2]] },
    // 21
    { hint: "Suppose C5–D5 gets a line.\nThen B3–C3, C3–D3, B6–C6, C6–D6, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 23
    { hint: "Suppose B6–C6 gets a line.\nThen B3–C3, C3–D3, C6–D6, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So B6–C6 gets a cross.",
      set: [[36,2]] },
    // 24
    { hint: "Suppose C6–D6 gets a line.\nThen B3–C3, C3–D3, B7–C7, C7–D7 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C3. So C6–D6 gets a cross.",
      set: [[37,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[44,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 40
    { hint: "Suppose B2–C2 gets a cross.\nThen B1–B2 and B2–B3 get a line: the loop must pass through the cell at B2, and only these sides are open.\nNow the loop closes too early. So B2–C2 gets a line.",
      set: [[8,1]] },
    // 41
    { hint: "Suppose D6–E6 gets a line.\nThen D5–E5, D7–E7, D8–E8 and D4–D5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at D5. So D6–E6 gets a cross.",
      set: [[38,2]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[91,1],[99,1]] },
    // 43
    { hint: "Suppose D8–E8 gets a line.\nThen D7–E7, E7–F7, E6–E7, F7–F8 and G7–G8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E7. So D8–E8 gets a cross.",
      set: [[52,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[108,1]] },
    // 47
    { hint: "Suppose B1–B2 gets a line.\nThen C2–D2, B3–C3, C1–C2 and C2–C3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C2. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 53
    { hint: "Suppose F1–G1 gets a line.\nThen E2–F2, F2–G2, D1–D2, E1–E2 and F2–F3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F2. So F1–G1 gets a cross.",
      set: [[5,2]] },
    // 54
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[61,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 59
    { hint: "Suppose D1–D2 gets a line.\nThen E2–F2, F2–G2, E1–E2 and F2–F3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at F2. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 62
    { hint: "Suppose G3–G4 gets a line.\nThen F2–G2, E3–F3, F2–F3 and F3–F4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F3. So G3–G4 gets a cross.",
      set: [[78,2]] },
    // 63
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[19,1],[70,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 65
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[86,1]] },
    // 66
    { hint: "Suppose D3–E3 gets a line.\nThen D2–E2, E2–F2, E3–F3, D4–E4, F3–F4, E4–E5 and F4–F5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So D3–E3 gets a cross.",
      set: [[17,2]] },
    // 67
    { hint: "Suppose D4–E4 gets a line.\nThen D2–E2, E2–F2, E3–F3, F3–F4, E4–E5 and F4–F5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E2. So D4–E4 gets a cross.",
      set: [[24,2]] },
    // 68
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[75,1],[83,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 70
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 73
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 74
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[11,2],[18,2],[77,2],[84,2],[85,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 79
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[92,1]] },
    // 80
    { hint: "Suppose F5–G5 gets a line.\nThen F6–G6, F7–G7 and G7–G8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G7. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 83
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 86
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[109,2],[110,2]] },
    // 87
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[101,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
