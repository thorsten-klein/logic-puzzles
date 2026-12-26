// Golem Grad, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4uLi4uLi41Li4uLi4uLi4uLi4uLjIiLCJvIjoiMDAwMTAwMDEwMTAxMDEwMTAxMDExMTAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nNow the white area of the 5 at A3 is closed too early. So A2 is a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose A1 is a shaded cell.\nNow A1 is not a snake end, but it can not have two shaded neighbours. So A1 is a white cell.",
      set: [[0,2]] },
    // 4
    { hint: "Suppose C5 is a white cell.\nNow D1 and A4 can no longer connect. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "Suppose D5 is a shaded cell.\nNow the white area of the 2 at E5 is closed too early. So D5 is a white cell.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose D4 is a white cell.\nNow the white area of the 2 at E5 has too many cells. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 9
    { hint: "A snake end needs a shaded neighbour.",
      set: [[6,1]] },
    // 10
    { hint: "Suppose B1 is a shaded cell.\nNow the white area of the 5 at A3 is closed too early. So B1 is a white cell.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose C1 is a shaded cell.\nNow the white area of the 5 at A3 is closed too early. So C1 is a white cell.",
      set: [[2,2]] },
    // 12
    { hint: "Suppose D2 is a white cell.\nNow D1 and B2 can no longer connect. So D2 is a shaded cell.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
