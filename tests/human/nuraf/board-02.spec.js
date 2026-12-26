// Nuraf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuraf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyYWYiLCJkIjp7InIiOjUsImMiOjUsImciOiI0LjEuLi4uLi4uLjI1LjI0Li4uNDEuLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose C2 is a white cell.\nNow the white area at C1 has more than two numbers. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 2
    { hint: "Suppose A3 is a white cell.\nNow the white area at A3 has more than two numbers. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow C2 and A3 can no longer connect. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose B1 is a shaded cell.\nNow the white area at A1 is closed, but it does not have two numbers. So B1 is a white cell.",
      set: [[1,2]] },
    // 5
    { hint: "Suppose D1 is a white cell.\nNow the white area at A1 is too big for its numbers. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nNow the white area at A1 has more than two numbers. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nNow D1 and A2 can no longer connect. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the white area at B3 has more than two numbers. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nNow the white area at B3 has more than two numbers. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose C4 is a shaded cell.\nNow the white area at B3 is closed, but its size is not between 2 and 5. So C4 is a white cell.",
      set: [[17,2]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nNow the white area at B3 has more than two numbers. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 12
    { hint: "Suppose B5 is a white cell.\nNow D1 and B4 can no longer connect. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 13
    { hint: "Suppose C5 is a white cell.\nNow D1 and B4 can no longer connect. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 14
    { hint: "Suppose D5 is a white cell.\nNow D1 and B4 can no longer connect. So D5 is a shaded cell.",
      set: [[23,1]] },
    // 15
    { hint: "Suppose E2 is a shaded cell.\nThen E1 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at E1 is closed, but it does not have two numbers. So E2 is a white cell.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is too big for its numbers. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 17
    { hint: "Suppose E5 is a white cell.\nNow the white area at E2 is too big for its numbers. So E5 is a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
