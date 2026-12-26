// Nuribou, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uLi4uNS4uMi4uLi4xLi4uLjIuNC4uLi4uLjguMS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E2 is a white cell.\nNow the numbers at E3 and F2 are in one white area. So E2 is a shaded cell.",
      set: [[10,1]] },
    // 2
    { hint: "Suppose D3 is a white cell.\nNow the numbers at D4 and E3 are in one white area. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Stripes are straight and never touch by a side.",
      set: [[9,2]] },
    // 4
    { hint: "Suppose F3 is a white cell.\nNow the numbers at F2 and F4 are in one white area. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 5
    { hint: "Suppose E1 is a white cell.\nNow the stripes at E2 and F3 touch at a corner and have the same length. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 6
    { hint: "Stripes are straight and never touch by a side.",
      set: [[3,2]] },
    // 7
    { hint: "Stripes are straight and never touch by a side.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose E4 is a white cell.\nNow the numbers at E3 and D4 are in one white area. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 9
    { hint: "Suppose C5 is a white cell.\nNow the white area of the 1 at C6 is too big. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Suppose E5 is a white cell.\nNow the stripes at F3 and E4 touch at a corner and have the same length. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 11
    { hint: "Stripes are straight and never touch by a side.",
      set: [[27,2]] },
    // 12
    { hint: "Stripes are straight and never touch by a side.",
      set: [[29,2]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow the white area of the 2 at D4 is too big. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 14
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 15
    { hint: "Stripes are straight and never touch by a side.",
      set: [[19,2],[25,2]] },
    // 16
    { hint: "Suppose B3 is a white cell.\nNow the white area of the 5 at C2 is too big. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 17
    { hint: "Suppose B6 is a white cell.\nNow the numbers at A6 and C6 are in one white area. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 18
    { hint: "Suppose A2 is a shaded cell.\nNow the white area of the 8 at A6 can not get big enough. So A2 is a white cell.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 5 at C2 is too big. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 20
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 21
    { hint: "Suppose A1 is a shaded cell.\nNow the white area of the 8 at A6 can not get big enough. So A1 is a white cell.",
      set: [[0,2]] },
    // 22
    { hint: "Suppose B1 is a white cell.\nNow the stripes at B3 and C4 touch at a corner and have the same length. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 23
    { hint: "Stripes are straight and never touch by a side.",
      set: [[2,2]] },
    // 24
    { hint: "Suppose A4 is a shaded cell.\nNow the white area at A1 is closed without a number. So A4 is a white cell.",
      set: [[18,2]] },
    // 25
    { hint: "Suppose A5 is a shaded cell.\nNow the stripes at A5 and B6 touch at a corner and have the same length. So A5 is a white cell.",
      set: [[24,2]] },
    // 26
    { hint: "Suppose D6 is a white cell.\nNow the numbers at D4 and C6 are in one white area. So D6 is a shaded cell.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
