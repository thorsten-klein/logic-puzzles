// Golem Grad, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4xLi4yLi4uLi4uLi4uLi4uMi4uLi4uLjIuLi4uLi4uLi4uLi4uLi5iLi4uLi4uLi4uLi4uLi4uLjEuLi4uLi4uLi4zLi4yLjEuLi4uLiIsIm8iOiIwMDAxMDEwMDEwMDAxMDAxMDAxMDAxMDAwMDAwMDEwMDEwMTAxMDAxMDAxMDAwMDEwMTAxMDExMDAwMDEwMTAwMDAwMTAxMDAwMDEwMTEwMDEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[68,2]] },
    // 2
    { hint: "A snake end needs a shaded neighbour.",
      set: [[17,1]] },
    // 3
    { hint: "A snake end needs a shaded neighbour.",
      set: [[78,1]] },
    // 4
    { hint: "A snake end needs a shaded neighbour.",
      set: [[65,1]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nNow the white area of the 1 at E1 has too many cells. So E2 is a shaded cell.",
      set: [[13,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 7
    { hint: "Suppose F2 is a white cell.\nNow E2 is not a snake end, but it can not have two shaded neighbours. So F2 is a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 9
    { hint: "Suppose H2 is a white cell.\nNow the white area of the 2 at H1 has too many cells. So H2 is a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nNow the white area of the 2 at A4 is closed too early. So B4 is a white cell.",
      set: [[28,2]] },
    // 11
    { hint: "Suppose B3 is a white cell.\nNow C3 and A4 are two numbers in one white area. So B3 is a shaded cell.",
      set: [[19,1]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nNow B3 is not a snake end, but it can not have two shaded neighbours. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nNow A1 is not a snake end, but it can not have two shaded neighbours. So A1 is a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "Suppose C2 is a shaded cell.\nNow the white area of the 2 at C3 is closed too early. So C2 is a white cell.",
      set: [[11,2]] },
    // 16
    { hint: "Suppose B1 is a white cell.\nNow B2 is not a snake end, but it can not have two shaded neighbours. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 17
    { hint: "Suppose C1 is a white cell.\nNow the white area of the 2 at C3 has too many cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nNow the white area of the 2 at A4 has too many cells. So B5 is a shaded cell.",
      set: [[37,1]] },
    // 19
    { hint: "Suppose D8 is a white cell.\nNow the white area of the 1 at D9 has too many cells. So D8 is a shaded cell.",
      set: [[66,1]] },
    // 20
    { hint: "Suppose A9 is a shaded cell.\nNow A9 is not a snake end, but it can not have two shaded neighbours. So A9 is a white cell.",
      set: [[72,2]] },
    // 21
    { hint: "Suppose A8 is a white cell.\nNow the white area of the 2 at B9 has too many cells. So A8 is a shaded cell.",
      set: [[63,1]] },
    // 22
    { hint: "Suppose B8 is a white cell.\nNow the white area of the 2 at B9 has too many cells. So B8 is a shaded cell.",
      set: [[64,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[55,2]] },
    // 24
    { hint: "Suppose H9 is a white cell.\nThen I8 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the white area of the 3 at H8 is closed too early. So H9 is a shaded cell.",
      set: [[79,1]] },
    // 25
    { hint: "Suppose I8 is a shaded cell.\nNow the white area of the 3 at H8 is closed too early. So I8 is a white cell.",
      set: [[71,2]] },
    // 26
    { hint: "Suppose I7 is a shaded cell.\nNow the white area of the 3 at H8 is closed too early. So I7 is a white cell.",
      set: [[62,2]] },
    // 27
    { hint: "A snake end needs a shaded neighbour.",
      set: [[52,1]] },
    // 28
    { hint: "Suppose I5 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So I5 is a white cell.",
      set: [[44,2]] },
    // 29
    { hint: "Suppose I4 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So I4 is a white cell.",
      set: [[35,2]] },
    // 30
    { hint: "Suppose I3 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So I3 is a white cell.",
      set: [[26,2]] },
    // 31
    { hint: "Suppose H3 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So H3 is a white cell.",
      set: [[25,2]] },
    // 32
    { hint: "A snake end needs a shaded neighbour.",
      set: [[33,1]] },
    // 33
    { hint: "No 2×2 block may be all shaded.",
      set: [[41,2]] },
    // 34
    { hint: "Suppose G3 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So G3 is a white cell.",
      set: [[24,2]] },
    // 35
    { hint: "Suppose F3 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So F3 is a white cell.",
      set: [[23,2]] },
    // 36
    { hint: "Suppose D4 is a white cell.\nNow B1 and C4 can no longer connect. So D4 is a shaded cell.",
      set: [[30,1]] },
    // 37
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 38
    { hint: "Suppose E4 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So E4 is a white cell.",
      set: [[31,2]] },
    // 39
    { hint: "Suppose E5 is a shaded cell.\nNow the white area of the 11 at H5 is closed too early. So E5 is a white cell.",
      set: [[40,2]] },
    // 40
    { hint: "Suppose B6 is a white cell.\nNow B5 is not a snake end, but it can not have two shaded neighbours. So B6 is a shaded cell.",
      set: [[46,1]] },
    // 41
    { hint: "No 2×2 block may be all shaded.",
      set: [[45,2]] },
    // 42
    { hint: "Suppose D6 is a white cell.\nNow B1 and F4 can no longer connect. So D6 is a shaded cell.",
      set: [[48,1]] },
    // 43
    { hint: "Suppose F6 is a white cell.\nNow the white area of the 11 at H5 has too many cells. So F6 is a shaded cell.",
      set: [[50,1]] },
    // 44
    { hint: "No 2×2 block may be all shaded.",
      set: [[58,2]] },
    // 45
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a white cell, since no 2×2 block may be all shaded.\nNow the shaded cells can not be split into snakes. So C7 is a white cell.",
      set: [[56,2]] },
    // 46
    { hint: "Suppose D7 is a white cell.\nNow B1 and A7 can no longer connect. So D7 is a shaded cell.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
