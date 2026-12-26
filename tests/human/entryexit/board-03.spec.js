// EntryExit, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo4LCJnIjoiMDgwODA5MDkwOTBhMGEwYTA3MDgwODAxMDEwYjBiMGEwNzA4MDgwMjAxMGMwYzBjMDcwMjAyMDIwMTAxMDEwZDA3MDIwNTA1MDUwNTAwMGQwNzAyMDQwNDAzMDUwMDBkMDcwMzAzMDMwMzA1MDAwZTA2MDYwNjA2MDYwNjBlMGUifX0',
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
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[7,2],[14,2],[21,2],[28,2],[35,2],[42,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 11
    { hint: "Suppose C1–D1 gets a cross.\nThen C1–C2 and B1–C1 get a line: the loop must pass through the cell at C1, and only these sides are open.\nNow the loop crosses a region border too often. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 12
    { hint: "Suppose C2–D2 gets a line.\nThen B1–C1, C3–D3, C1–C2, B3–B4 and C3–C4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C1. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose C3–D3 gets a line.\nThen B1–C1, C1–C2, B3–B4 and C3–C4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C1. So C3–D3 gets a cross.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose E8–F8 gets a cross.\nThen F7–F8 and F8–G8 get a line: the loop must pass through the cell at F8, and only these sides are open.\nNow the loop crosses a region border too often. So E8–F8 gets a line.",
      set: [[53,1]] },
    // 15
    { hint: "Suppose B3–B4 gets a line.\nThen B1–C1, C1–C2 and C3–C4 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at C1. So B3–B4 gets a cross.",
      set: [[73,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[65,1]] },
    // 17
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[81,1]] },
    // 18
    { hint: "Suppose C1–C2 gets a cross.\nThen C2–C3 and B2–C2 get a line: the loop must pass through the cell at C2, and only these sides are open.\nNow the loop closes too early. So C1–C2 gets a line.",
      set: [[58,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 24
    { hint: "Suppose D1–E1 gets a cross.\nThen E1–E2 and E1–F1 get a line: the loop must pass through the cell at E1, and only these sides are open.\nNow the loop crosses a region border too often. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 27
    { hint: "Suppose E2–F2 gets a line.\nThen D3–E3, E3–F3, D4–E4, G4–H4, E1–E2, F3–F4, G3–G4, E4–E5, F4–F5 and G4–G5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G4. So E2–F2 gets a cross.",
      set: [[11,2]] },
    // 28
    { hint: "Suppose D3–E3 gets a line.\nThen E3–F3, D4–E4, G4–H4, E1–E2, F3–F4, G3–G4, E4–E5, F4–F5 and G4–G5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G4. So D3–E3 gets a cross.",
      set: [[17,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 30
    { hint: "Suppose E3–F3 gets a line.\nThen D4–E4, G4–H4, E1–E2, F3–F4, G3–G4, E4–E5, F4–F5 and G4–G5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G4. So E3–F3 gets a cross.",
      set: [[18,2]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[68,1],[76,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[24,2]] },
    // 35
    { hint: "Suppose B5–C5 gets a line.\nThen B6–C6, C4–C5, D4–D5 and B6–B7 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at B6. So B5–C5 gets a cross.",
      set: [[29,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 37
    { hint: "Suppose F1–F2 gets a line.\nThen G2–H2, G1–G2 and H2–H3 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at H2. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 40
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[69,1]] },
    // 41
    { hint: "Suppose F3–F4 gets a line.\nThen G4–H4, G3–G4, E4–E5, F4–F5 and G4–G5 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G4. So F3–F4 gets a cross.",
      set: [[77,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[70,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[79,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 48
    { hint: "Suppose F4–G4 gets a cross.\nThen G4–G5 and G4–H4 get a line: the loop must pass through the cell at G4, and only these sides are open.\nNow the loop crosses a region border too often. So F4–G4 gets a line.",
      set: [[26,1]] },
    // 49
    { hint: "Suppose G5–H5 gets a line.\nThen G4–H4, G6–H6 and H6–H7 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at H6. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 50
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[95,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 53
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[84,2],[85,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 55
    { hint: "Suppose F5–G5 gets a line.\nThen F6–G6, G6–H6, F7–G7, G7–H7 and G7–G8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G7. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 56
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[93,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 58
    { hint: "Suppose F6–G6 gets a line.\nThen G6–H6, F7–G7, G7–H7 and G7–G8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G7. So F6–G6 gets a cross.",
      set: [[40,2]] },
    // 59
    { hint: "Suppose G6–H6 gets a line.\nThen F7–G7, G7–H7 and G7–G8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at G7. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 63
    { hint: "Suppose C4–C5 gets a line.\nThen B6–C6, D4–D5 and B6–B7 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at B6. So C4–C5 gets a cross.",
      set: [[82,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 66
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[30,1],[90,1]] },
    // 67
    { hint: "Suppose E6–F6 gets a line.\nThen E7–F7, F7–G7, D5–D6, E5–E6 and F7–F8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at F7. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 69
    { hint: "Suppose E5–E6 gets a line.\nThen E7–F7, F7–G7, D5–D6 and F7–F8 get a cross: this region is already entered and left once. The loop crosses no more of its border.\nNow the line can not go on from the cell at F7. So E5–E6 gets a cross.",
      set: [[92,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 72
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[100,1]] },
    // 73
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[36,2],[98,2],[99,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 76
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[46,2],[105,2],[106,2],[107,2],[108,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 83
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[47,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
