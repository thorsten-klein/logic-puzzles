// Golem Grad, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uLi4uLjQuLi4uLi4uLi4uLjUuLjIuLi4uLi4uLi4uNC4uLi4uLi4uLjIuLi4zLi4uLi4uLi4xLi4iLCJvIjoiMDEwMDEwMTEwMDEwMDAwMDEwMDEwMDEwMDAxMDAxMDExMDAwMTAwMDAwMDEwMDAxMDAxMDAwMDExMDExMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[51,2]] },
    // 2
    { hint: "A snake end needs a shaded neighbour.",
      set: [[57,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[49,2]] },
    // 4
    { hint: "Suppose B4 is a shaded cell.\nNow the white area of the 5 at A4 is closed too early. So B4 is a white cell.",
      set: [[25,2]] },
    // 5
    { hint: "Suppose A6 is a white cell.\nNow the white area of the 2 at A7 has too many cells. So A6 is a shaded cell.",
      set: [[40,1]] },
    // 6
    { hint: "Suppose B6 is a white cell.\nNow the white area of the 2 at A7 has too many cells. So B6 is a shaded cell.",
      set: [[41,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[33,2]] },
    // 8
    { hint: "Suppose C6 is a white cell.\nNow B6 is not a snake end, but it can not have two shaded neighbours. So C6 is a shaded cell.",
      set: [[42,1]] },
    // 9
    { hint: "Suppose F7 is a white cell.\nNow E7 and F8 are two numbers in one white area. So F7 is a shaded cell.",
      set: [[53,1]] },
    // 10
    { hint: "Suppose E6 is a shaded cell.\nNow the white area of the 3 at E7 is closed too early. So E6 is a white cell.",
      set: [[44,2]] },
    // 11
    { hint: "Suppose F6 is a white cell.\nNow the white area of the 3 at E7 has too many cells. So F6 is a shaded cell.",
      set: [[45,1]] },
    // 12
    { hint: "Suppose G7 is a white cell.\nNow F7 is not a snake end, but it can not have two shaded neighbours. So G7 is a shaded cell.",
      set: [[54,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[63,2]] },
    // 15
    { hint: "Suppose F5 is a white cell.\nNow F6 is not a snake end, but it can not have two shaded neighbours. So F5 is a shaded cell.",
      set: [[37,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose E3 is a white cell.\nNow E2 and D4 are two numbers in one white area. So E3 is a shaded cell.",
      set: [[20,1]] },
    // 18
    { hint: "Suppose F3 is a white cell.\nNow E3 is not a snake end, but it can not have two shaded neighbours. So F3 is a shaded cell.",
      set: [[21,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[30,2]] },
    // 20
    { hint: "Suppose D5 is a white cell.\nNow the white area of the 2 at D4 has too many cells. So D5 is a shaded cell.",
      set: [[35,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 22
    { hint: "A snake end needs a shaded neighbour.",
      set: [[18,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 24
    { hint: "Suppose B3 is a shaded cell.\nNow the white area of the 5 at A4 is closed too early. So B3 is a white cell.",
      set: [[17,2]] },
    // 25
    { hint: "A snake end needs a shaded neighbour.",
      set: [[8,1]] },
    // 26
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 5 at A4 has too many cells. So B2 is a shaded cell.",
      set: [[9,1]] },
    // 27
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 28
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 29
    { hint: "Suppose D1 is a shaded cell.\nNow D1 is not a snake end, but it can not have two shaded neighbours. So D1 is a white cell.",
      set: [[3,2]] },
    // 30
    { hint: "A snake end needs a shaded neighbour.",
      set: [[5,1]] },
    // 31
    { hint: "Suppose F2 is a white cell.\nNow the white area of the 4 at E2 has too many cells. So F2 is a shaded cell.",
      set: [[13,1]] },
    // 32
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 33
    { hint: "Suppose H5 is a shaded cell.\nNow the white area of the 4 at G5 is closed too early. So H5 is a white cell.",
      set: [[39,2]] },
    // 34
    { hint: "A snake end needs a shaded neighbour.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
