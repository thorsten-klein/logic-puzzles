// Nuraf, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuraf', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyYWYiLCJkIjp7InIiOjYsImMiOjYsImciOiIzMS4uLi4uLi4uMy4uLi4uMS4uLjQuLi4xLjcuLjQzLi4uMS4ifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nNow the white area at A1 is too big for its numbers. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is too big for its numbers. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow the white area at A1 is too big for its numbers. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nNow the white area at A1 is too big for its numbers. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose D2 is a white cell.\nNow the white area at D2 is too big for its numbers. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 6
    { hint: "Suppose D1 is a white cell.\nNow the white area at D1 is closed, but it does not have two numbers. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose F2 is a white cell.\nNow the white area at E2 is too big for its numbers. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose F1 is a white cell.\nNow the white area at F1 is closed, but it does not have two numbers. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose C3 is a shaded cell.\nNow the white area at C2 is closed, but it does not have two numbers. So C3 is a white cell.",
      set: [[14,2]] },
    // 11
    { hint: "Suppose D3 is a white cell.\nNow the white area at C2 has more than two numbers. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 12
    { hint: "Suppose F3 is a white cell.\nNow the white area at E2 is too big for its numbers. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose A4 is a white cell.\nNow the white area at A4 is too big for its numbers. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow C1 and A2 can no longer connect. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow the white area at E2 is too big for its numbers. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 16
    { hint: "Suppose B5 is a white cell.\nNow the white area at C2 has more than two numbers. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 17
    { hint: "Suppose D5 is a white cell.\nNow C1 and A2 can no longer connect. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 18
    { hint: "Suppose B6 is a white cell.\nNow the white area at A5 is too big for its numbers. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 19
    { hint: "Suppose C6 is a white cell.\nNow C1 and A2 can no longer connect. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 20
    { hint: "Suppose D6 is a white cell.\nNow C1 and A2 can no longer connect. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 21
    { hint: "Suppose F6 is a shaded cell.\nNow C1 and F6 can no longer connect. So F6 is a white cell.",
      set: [[35,2]] },
    // 22
    { hint: "Suppose F4 is a white cell.\nNow the white area at F4 is too big for its numbers. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 23
    { hint: "Suppose E5 is a white cell.\nNow the white area at E5 is too big for its numbers. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[21,2]] },
    // 25
    { hint: "Suppose B3 is a shaded cell.\nThen A3 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at A3 is closed, but it does not have two numbers. So B3 is a white cell.",
      set: [[13,2]] },
    // 26
    { hint: "Suppose A3 is a white cell.\nNow the white area at C2 is too big for its numbers. So A3 is a shaded cell.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
