// Nuribou, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjguMy4uLi4uLi4uLi4uLjEuLi4uLi4zLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the numbers at A1 and C1 are in one white area. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nNow the white area at A1 is closed, but its size does not fit its number. So A2 is a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose A3 is a white cell.\nNow the numbers at A1 and A4 are in one white area. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Suppose B2 is a shaded cell.\nNow the white area at A1 is closed, but its size does not fit its number. So B2 is a white cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the numbers at A1 and C1 are in one white area. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose D1 is a shaded cell.\nNow the white area at C1 is closed, but its size does not fit its number. So D1 is a white cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose B3 is a shaded cell.\nNow the white area at A1 is closed, but its size does not fit its number. So B3 is a white cell.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the numbers at A1 and A4 are in one white area. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nNow the white area at A1 is closed, but its size does not fit its number. So C3 is a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose D2 is a white cell.\nNow the stripes at B1 and C2 touch at a corner and have the same length. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 11
    { hint: "Stripes are straight and never touch by a side.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose E1 is a shaded cell.\nNow the white area at C1 is closed, but its size does not fit its number. So E1 is a white cell.",
      set: [[4,2]] },
    // 13
    { hint: "Suppose E2 is a white cell.\nNow the white area of the 3 at C1 is too big. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 14
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose C4 is a white cell.\nNow the numbers at A1 and C5 are in one white area. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 16
    { hint: "Stripes are straight and never touch by a side.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose A5 is a white cell.\nNow the numbers at A4 and C5 are in one white area. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 18
    { hint: "Suppose D5 is a shaded cell.\nNow the white area at B5 is closed, but its size does not fit its number. So D5 is a white cell.",
      set: [[23,2]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nNow the numbers at A1 and C5 are in one white area. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 20
    { hint: "Suppose E4 is a shaded cell.\nNow the white area at A1 is closed, but its size does not fit its number. So E4 is a white cell.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose E5 is a white cell.\nNow the numbers at A1 and C5 are in one white area. So E5 is a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
