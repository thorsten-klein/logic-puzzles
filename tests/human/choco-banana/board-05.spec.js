// Choco Banana, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoidTF1Mi4uLi4udS4yLi4uLi4uLi4xLjJkLi4udS4yLi4ydXUzdTIuLnUuLi4uLi4uMi4uLi51Ni4yLnUuLi4uLiIsInByZXNldCI6IjIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Next-door numbers 30 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[1,1]] },
    // 2
    { hint: "Next-door numbers 1 and 30 differ, so these cells are in different areas and have different colours.",
      set: [[9,2]] },
    // 3
    { hint: "Next-door numbers 1 and 30 differ, so these cells are in different areas and have different colours.",
      set: [[2,2]] },
    // 4
    { hint: "Next-door numbers 30 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[3,1]] },
    // 5
    { hint: "Suppose A2 is a shaded cell.\nNow the white area at A1 is closed, but it is a rectangle. So A2 is a white cell.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose C2 is a shaded cell.\nNow the white area at C1 is closed, but it is a rectangle. So C2 is a white cell.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nNow the area of the 2 at D2 has too many cells. So D2 is a shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose E1 is a shaded cell.\nNow the area of the 2 at D1 has too many cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 9
    { hint: "Suppose E2 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So E2 is a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose D3 is a shaded cell.\nNow the area of the 2 at D1 has too many cells. So D3 is a white cell.",
      set: [[19,2]] },
    // 11
    { hint: "Suppose E3 is a white cell.\nNow the area of the 1 at E3 has too many cells. So E3 is a shaded cell.",
      set: [[20,1]] },
    // 12
    { hint: "Suppose F3 is a shaded cell.\nNow the area of the 1 at E3 has too many cells. So F3 is a white cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose E4 is a shaded cell.\nNow the area of the 1 at E3 has too many cells. So E4 is a white cell.",
      set: [[28,2]] },
    // 14
    { hint: "Suppose F4 is a white cell.\nNow the area of the 2 at F4 has too many cells. So F4 is a shaded cell.",
      set: [[29,1]] },
    // 15
    { hint: "Suppose D4 is a shaded cell.\nThen E5 is a shaded cell, since next-door numbers 3 and 30 differ, so these cells are in different areas and have different colours.\nNow the white area at E4 is closed, but it is a rectangle. So D4 is a white cell.",
      set: [[27,2]] },
    // 16
    { hint: "Next-door numbers 30 and 3 differ, so these cells are in different areas and have different colours.",
      set: [[35,1]] },
    // 17
    { hint: "Next-door numbers 3 and 30 differ, so these cells are in different areas and have different colours.",
      set: [[34,2]] },
    // 18
    { hint: "Next-door numbers 3 and 30 differ, so these cells are in different areas and have different colours.",
      set: [[36,2]] },
    // 19
    { hint: "Next-door numbers 30 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[37,1]] },
    // 20
    { hint: "Suppose G4 is a shaded cell.\nNow the area of the 2 at F4 has too many cells. So G4 is a white cell.",
      set: [[30,2]] },
    // 21
    { hint: "Suppose G3 is a white cell.\nNow the area of the 2 at G3 has too many cells. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 22
    { hint: "Next-door numbers 2 and 13 differ, so these cells are in different areas and have different colours.",
      set: [[23,2]] },
    // 23
    { hint: "Suppose F2 is a shaded cell.\nNow the white area at F3 is closed, but it is a rectangle. So F2 is a white cell.",
      set: [[13,2]] },
    // 24
    { hint: "Suppose G2 is a white cell.\nNow the area of the 2 at G3 can not get enough cells. So G2 is a shaded cell.",
      set: [[14,1]] },
    // 25
    { hint: "Suppose G1 is a shaded cell.\nNow the area of the 2 at G3 has too many cells. So G1 is a white cell.",
      set: [[6,2]] },
    // 26
    { hint: "Suppose H2 is a shaded cell.\nNow the shaded area at G2 can not become a rectangle. So H2 is a white cell.",
      set: [[15,2]] },
    // 27
    { hint: "Suppose H4 is a shaded cell.\nNow the area of the 13 at H3 can not get enough cells. So H4 is a white cell.",
      set: [[31,2]] },
    // 28
    { hint: "Suppose G5 is a shaded cell.\nNow the shaded area at F4 can not become a rectangle. So G5 is a white cell.",
      set: [[38,2]] },
    // 29
    { hint: "Suppose D6 is a white cell.\nNow the area of the 3 at D5 can not get enough cells. So D6 is a shaded cell.",
      set: [[43,1]] },
    // 30
    { hint: "Suppose C6 is a shaded cell.\nNow the shaded area at D5 can not become a rectangle. So C6 is a white cell.",
      set: [[42,2]] },
    // 31
    { hint: "Suppose E6 is a shaded cell.\nNow the shaded area at D5 can not become a rectangle. So E6 is a white cell.",
      set: [[44,2]] },
    // 32
    { hint: "Suppose F6 is a shaded cell.\nNow the area of the 2 at F4 has too many cells. So F6 is a white cell.",
      set: [[45,2]] },
    // 33
    { hint: "Suppose D7 is a white cell.\nNow the area of the 3 at D5 can not get enough cells. So D7 is a shaded cell.",
      set: [[51,1]] },
    // 34
    { hint: "Suppose C7 is a shaded cell.\nNow the shaded area at D5 can not become a rectangle. So C7 is a white cell.",
      set: [[50,2]] },
    // 35
    { hint: "Suppose E7 is a shaded cell.\nNow the shaded area at D5 can not become a rectangle. So E7 is a white cell.",
      set: [[52,2]] },
    // 36
    { hint: "Suppose B5 is a shaded cell.\nNow the area of the 30 at B5 can not get enough cells. So B5 is a white cell.",
      set: [[33,2]] },
    // 37
    { hint: "Next-door numbers 30 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[32,1]] },
    // 38
    { hint: "Next-door numbers 2 and 30 differ, so these cells are in different areas and have different colours.",
      set: [[40,2]] },
    // 39
    { hint: "Next-door numbers 30 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[48,1]] },
    // 40
    { hint: "Suppose A4 is a white cell.\nNow the area of the 2 at A5 can not get enough cells. So A4 is a shaded cell.",
      set: [[24,1]] },
    // 41
    { hint: "Suppose A3 is a shaded cell.\nNow the area of the 2 at A5 has too many cells. So A3 is a white cell.",
      set: [[16,2]] },
    // 42
    { hint: "Suppose B4 is a shaded cell.\nNow the shaded area at A4 can not become a rectangle. So B4 is a white cell.",
      set: [[25,2]] },
    // 43
    { hint: "Suppose B6 is a shaded cell.\nNow the white area at A6 is closed, but it is a rectangle. So B6 is a white cell.",
      set: [[41,2]] },
    // 44
    { hint: "Suppose F7 is a shaded cell.\nNow the area of the 30 at F7 can not get enough cells. So F7 is a white cell.",
      set: [[53,2]] },
    // 45
    { hint: "Next-door numbers 30 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[54,1]] },
    // 46
    { hint: "Suppose G6 is a white cell.\nNow the area of the 13 at H3 has too many cells. So G6 is a shaded cell.",
      set: [[46,1]] },
    // 47
    { hint: "Suppose H5 is a shaded cell.\nNow the area of the 13 at H3 can not get enough cells. So H5 is a white cell.",
      set: [[39,2]] },
    // 48
    { hint: "Suppose C8 is a shaded cell.\nNow the area of the 30 at C8 can not get enough cells. So C8 is a white cell.",
      set: [[58,2]] },
    // 49
    { hint: "Suppose D8 is a shaded cell.\nNow the area of the 3 at D5 has too many cells. So D8 is a white cell.",
      set: [[59,2]] },
    // 50
    { hint: "Suppose G8 is a white cell.\nNow the area of the 6 at G7 can not get enough cells. So G8 is a shaded cell.",
      set: [[62,1]] },
    // 51
    { hint: "Suppose F1 is a shaded cell.\nNow the area of the 13 at H3 can not get enough cells. So F1 is a white cell.",
      set: [[5,2]] },
    // 52
    { hint: "Suppose H1 is a shaded cell.\nNow the area of the 13 at H3 can not get enough cells. So H1 is a white cell.",
      set: [[7,2]] },
    // 53
    { hint: "Suppose H6 is a white cell.\nNow the area of the 13 at H3 has too many cells. So H6 is a shaded cell.",
      set: [[47,1]] },
    // 54
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[55,1]] },
    // 55
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[63,1]] },
    // 56
    { hint: "Suppose B8 is a shaded cell.\nNow the area of the 30 at A1 can not get enough cells. So B8 is a white cell.",
      set: [[57,2]] },
    // 57
    { hint: "Suppose A8 is a white cell.\nNow the area of the 2 at A8 has too many cells. So A8 is a shaded cell.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
