// Nuribou, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uMi4uLjEuLjMuLi4uLi4uLjIuLi4uOC4uLi4uLi4xLjIuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the white area of the 1 at A2 is too big. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the numbers at C1 and D2 are in one white area. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow the white area of the 1 at A2 is too big. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 4
    { hint: "Stripes are straight and never touch by a side.",
      set: [[1,2]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the numbers at C1 and D2 are in one white area. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 6
    { hint: "Stripes are straight and never touch by a side.",
      set: [[13,2],[14,2]] },
    // 7
    { hint: "Suppose A3 is a white cell.\nNow the numbers at A2 and A4 are in one white area. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the white area of the 3 at D2 is too big. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose E2 is a shaded cell.\nNow the white area at D2 is closed, but its size does not fit its number. So E2 is a white cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nNow the white area of the 2 at A4 is too big. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 11
    { hint: "Suppose C4 is a shaded cell.\nNow the white area at B3 is closed without a number. So C4 is a white cell.",
      set: [[20,2]] },
    // 12
    { hint: "Suppose A5 is a shaded cell.\nNow the white area at A4 is closed, but its size does not fit its number. So A5 is a white cell.",
      set: [[24,2]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nNow the stripes at A3 and B4 touch at a corner and have the same length. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Stripes are straight and never touch by a side.",
      set: [[26,2]] },
    // 15
    { hint: "Suppose D5 is a white cell.\nNow the white area of the 2 at D6 is too big. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose A6 is a white cell.\nNow the numbers at A4 and B6 are in one white area. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 17
    { hint: "Suppose C6 is a white cell.\nNow the numbers at B6 and D6 are in one white area. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 18
    { hint: "Suppose D4 is a shaded cell.\nNow the white area at B3 is closed without a number. So D4 is a white cell.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose E4 is a shaded cell.\nNow the white area at B3 is closed without a number. So E4 is a white cell.",
      set: [[22,2]] },
    // 20
    { hint: "Suppose E3 is a white cell.\nNow the numbers at D2 and F4 are in one white area. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 21
    { hint: "Suppose F3 is a white cell.\nNow the stripes at C2 and D3 touch at a corner and have the same length. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 22
    { hint: "Stripes are straight and never touch by a side.",
      set: [[11,2]] },
    // 23
    { hint: "Suppose E1 is a white cell.\nNow the white area of the 3 at D2 is too big. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 24
    { hint: "Suppose F1 is a white cell.\nNow the stripes at D1 and C2 touch at a corner and have the same length. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 25
    { hint: "Suppose E5 is a white cell.\nNow the stripes at D5 and C6 touch at a corner and have the same length. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 26
    { hint: "Stripes are straight and never touch by a side.",
      set: [[34,2]] },
    // 27
    { hint: "Suppose F5 is a shaded cell.\nNow the white area at B3 is closed, but its size does not fit its number. So F5 is a white cell.",
      set: [[29,2]] },
    // 28
    { hint: "Suppose F6 is a white cell.\nNow the numbers at F4 and D6 are in one white area. So F6 is a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
