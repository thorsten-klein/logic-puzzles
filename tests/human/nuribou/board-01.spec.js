// Nuribou, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi42Li4uLi4uLi4uNDEuLi4uLjQuLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E2 is a white cell.\nNow the numbers at E1 and E3 are in one white area. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose D1 is a shaded cell.\nNow the white area at E1 is closed, but its size does not fit its number. So D1 is a white cell.",
      set: [[3,2]] },
    // 3
    { hint: "Suppose A3 is a white cell.\nNow the white area of the 1 at A4 is too big. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Suppose B4 is a white cell.\nNow the numbers at A4 and B5 are in one white area. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 5
    { hint: "Stripes are straight and never touch by a side.",
      set: [[11,2]] },
    // 6
    { hint: "Suppose A5 is a white cell.\nNow the numbers at A4 and B5 are in one white area. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 7
    { hint: "Suppose C4 is a white cell.\nNow the stripes at B4 and A5 touch at a corner and have the same length. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 9
    { hint: "Stripes are straight and never touch by a side.",
      set: [[22,2]] },
    // 10
    { hint: "Suppose D5 is a shaded cell.\nNow the white area at B5 is closed, but its size does not fit its number. So D5 is a white cell.",
      set: [[23,2]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nThen D2 and D4 are white cells, since stripes are straight and never touch by a side.\nNow the stripes at E2 and D3 touch at a corner and have the same length. So D3 is a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 4 at E3 is too big. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 13
    { hint: "Stripes are straight and never touch by a side.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nNow the white area at A2 is closed without a number. So A1 is a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "Suppose B1 is a shaded cell.\nNow the white area at A1 is closed without a number. So B1 is a white cell.",
      set: [[1,2]] },
    // 16
    { hint: "Suppose C1 is a shaded cell.\nNow the white area at A1 is closed without a number. So C1 is a white cell.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose C2 is a white cell.\nNow the stripes at B2 and A3 touch at a corner and have the same length. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose D2 is a white cell.\nNow the numbers at E1 and E3 are in one white area. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nNow the numbers at E3 and B5 are in one white area. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 20
    { hint: "Suppose E4 is a white cell.\nNow the white area of the 4 at E3 is too big. So E4 is a shaded cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
