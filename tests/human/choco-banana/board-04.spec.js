// Choco Banana, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi54Li4uLi54Li4ueDIuLi42eDF4Lng2Ni54Li4uLnh4Li4uLjY2Nnh4Li4uLjZ4MSIsInByZXNldCI6IjAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Next-door numbers 33 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[19,1]] },
    // 2
    { hint: "Next-door numbers 33 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[13,1]] },
    // 3
    { hint: "Next-door numbers 2 and 33 differ, so these cells are in different areas and have different colours.",
      set: [[20,2]] },
    // 4
    { hint: "Next-door numbers 1 and 33 differ, so these cells are in different areas and have different colours.",
      set: [[26,2]] },
    // 5
    { hint: "Next-door numbers 1 and 33 differ, so these cells are in different areas and have different colours.",
      set: [[18,2]] },
    // 6
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[17,1]] },
    // 7
    { hint: "Next-door numbers 33 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[48,1]] },
    // 8
    { hint: "Next-door numbers 1 and 33 differ, so these cells are in different areas and have different colours.",
      set: [[47,2]] },
    // 9
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[46,1]] },
    // 10
    { hint: "Suppose G1 is a white cell.\nNow the area of the 2 at G2 can not get enough cells. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded area at F1 can not become a rectangle. So F1 is a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose G4 is a shaded cell.\nNow the white area at G3 is closed, but it is a rectangle. So G4 is a white cell.",
      set: [[27,2]] },
    // 13
    { hint: "Suppose F6 is a shaded cell.\nNow the white area at F7 is closed, but it is a rectangle. So F6 is a white cell.",
      set: [[40,2]] },
    // 14
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[39,1]] },
    // 15
    { hint: "Next-door numbers 6 and 33 differ, so these cells are in different areas and have different colours.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose B4 is a shaded cell.\nThen C4 is a white cell, since next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.\nNow the area of the 33 at B4 can not get enough cells. So B4 is a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[23,1]] },
    // 18
    { hint: "Suppose C1 is a shaded cell.\nNow the area of the 33 at C1 can not get enough cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 19
    { hint: "Suppose B2 is a shaded cell.\nNow the area of the 33 at B2 can not get enough cells. So B2 is a white cell.",
      set: [[8,2]] },
    // 20
    { hint: "Suppose D5 is a shaded cell.\nNow the area of the 33 at D5 can not get enough cells. So D5 is a white cell.",
      set: [[31,2]] },
    // 21
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[24,1]] },
    // 22
    { hint: "Next-door numbers 33 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[38,1]] },
    // 23
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[16,1]] },
    // 24
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[45,1]] },
    // 25
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded area at B3 can not become a rectangle. So B3 is a white cell.",
      set: [[15,2]] },
    // 26
    { hint: "Suppose E4 is a shaded cell.\nNow the shaded area at C3 can not become a rectangle. So E4 is a white cell.",
      set: [[25,2]] },
    // 27
    { hint: "Suppose C5 is a shaded cell.\nNow the shaded area at C3 can not become a rectangle. So C5 is a white cell.",
      set: [[30,2]] },
    // 28
    { hint: "Suppose D2 is a white cell.\nNow the area of the 6 at C4 can not get enough cells. So D2 is a shaded cell.",
      set: [[10,1]] },
    // 29
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[9,1]] },
    // 30
    { hint: "Suppose D1 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So D1 is a white cell.",
      set: [[3,2]] },
    // 31
    { hint: "Suppose E2 is a shaded cell.\nNow the shaded area at C2 can not become a rectangle. So E2 is a white cell.",
      set: [[11,2]] },
    // 32
    { hint: "Suppose C6 is a white cell.\nNow the area of the 6 at C6 has too many cells. So C6 is a shaded cell.",
      set: [[37,1]] },
    // 33
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
