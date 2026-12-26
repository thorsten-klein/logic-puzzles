// Nuribou, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLjQuLmIuLi4uLi4uLi4uLi4yLi4uLi4uLi4uLjEuLi4uNCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A5 is a white cell.\nNow the white area of the 1 at A6 is too big. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 2
    { hint: "Suppose B6 is a white cell.\nNow the white area of the 1 at A6 is too big. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 3
    { hint: "Stripes are straight and never touch by a side.",
      set: [[25,2]] },
    // 4
    { hint: "Suppose B3 is a white cell.\nNow the white area of the 2 at B4 is too big. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nNow the white area of the 2 at B4 is too big. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 6
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose C4 is a white cell.\nNow the white area of the 2 at B4 is too big. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose C5 is a white cell.\nNow the white area of the 2 at B4 is too big. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Stripes are straight and never touch by a side.",
      set: [[21,2],[27,2]] },
    // 11
    { hint: "Stripes are straight and never touch by a side.",
      set: [[32,2]] },
    // 12
    { hint: "Suppose D6 is a shaded cell.\nNow the white area at C6 is closed without a number. So D6 is a white cell.",
      set: [[33,2]] },
    // 13
    { hint: "Suppose E6 is a white cell.\nNow the white area of the 4 at F6 is too big. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 14
    { hint: "Suppose F5 is a shaded cell.\nNow the white area at F6 is closed, but its size does not fit its number. So F5 is a white cell.",
      set: [[29,2]] },
    // 15
    { hint: "Suppose E5 is a white cell.\nNow the white area of the 4 at F6 is too big. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 16
    { hint: "Suppose F4 is a shaded cell.\nNow the white area at F5 is closed, but its size does not fit its number. So F4 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nNow the white area of the 4 at F6 is too big. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 18
    { hint: "Suppose D3 is a shaded cell.\nNow the white area at D4 is closed without a number. So D3 is a white cell.",
      set: [[15,2]] },
    // 19
    { hint: "Suppose D2 is a white cell.\nNow the white area of the 4 at D1 is too big. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 20
    { hint: "Suppose F3 is a shaded cell.\nNow the white area at F4 is closed, but its size does not fit its number. So F3 is a white cell.",
      set: [[17,2]] },
    // 21
    { hint: "Suppose F2 is a white cell.\nNow the white area of the 4 at F6 is too big. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 22
    { hint: "Suppose E3 is a white cell.\nNow the white area of the 4 at F6 is too big. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 23
    { hint: "Stripes are straight and never touch by a side.",
      set: [[10,2]] },
    // 24
    { hint: "Suppose E1 is a shaded cell.\nNow the white area at E2 is closed without a number. So E1 is a white cell.",
      set: [[4,2]] },
    // 25
    { hint: "Suppose C2 is a shaded cell.\nNow the white area of the 11 at A2 can not get big enough. So C2 is a white cell.",
      set: [[8,2]] },
    // 26
    { hint: "Suppose C1 is a white cell.\nNow the white area of the 4 at D1 is too big. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 27
    { hint: "Suppose B1 is a white cell.\nNow the stripes at C1 and D2 touch at a corner and have the same length. So B1 is a shaded cell.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
