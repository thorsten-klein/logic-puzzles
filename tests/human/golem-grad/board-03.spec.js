// Golem Grad, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4xLi4uLi4uLi4uNS4uMS4uLi4uLi4uLi4uLi4uLi4uLi4uLjMuLjIuLi4uLi4uLi4iLCJvIjoiMTAwMDAwMDAxMTAwMDEwMTAwMDEwMDAwMTAwMDAwMTEwMTAxMDAxMDEwMDEwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 4
    { hint: "A snake end needs a shaded neighbour.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nNow the white area of the 1 at B1 has too many cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose D1 is a white cell.\nNow C1 is not a snake end, but it can not have two shaded neighbours. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nNow D1 is not a snake end, but it can not have two shaded neighbours. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose F1 is a white cell.\nNow E1 is not a snake end, but it can not have two shaded neighbours. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose A4 is a white cell.\nNow the white area of the 1 at A3 has too many cells. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nNow A4 is not a snake end, but it can not have two shaded neighbours. So B4 is a shaded cell.",
      set: [[22,1]] },
    // 12
    { hint: "Suppose A5 is a white cell.\nNow A4 is not a snake end, but it can not have two shaded neighbours. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 14
    { hint: "Suppose E5 is a shaded cell.\nNow the white area of the 2 at E6 is closed too early. So E5 is a white cell.",
      set: [[32,2]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow the white area of the 2 at E6 has too many cells. So E4 is a shaded cell.",
      set: [[25,1]] },
    // 16
    { hint: "Suppose C7 is a white cell.\nNow the white area of the 3 at B6 has too many cells. So C7 is a shaded cell.",
      set: [[44,1]] },
    // 17
    { hint: "Suppose D7 is a white cell.\nNow C7 is not a snake end, but it can not have two shaded neighbours. So D7 is a shaded cell.",
      set: [[45,1]] },
    // 18
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block may be all shaded.\nNow D3 is not a snake end, but it can not have two shaded neighbours. So D3 is a white cell.",
      set: [[17,2]] },
    // 19
    { hint: "Suppose F2 is a white cell.\nNow the white area of the 5 at E2 has too many cells. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 22
    { hint: "Suppose E3 is a white cell.\nNow the white area of the 5 at E2 has too many cells. So E3 is a shaded cell.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
