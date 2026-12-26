// Nuraf, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuraf', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyYWYiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uNC4uMS4uMS4uMy4uLi41LjYzLi4uLi4uLi4yLi4uMzEifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the white area at B1 is too big for its numbers. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the white area at A2 is too big for its numbers. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose A1 is a white cell.\nNow the white area at A1 is closed, but it does not have two numbers. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the white area at B2 is too big for its numbers. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nNow A1 and C2 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow the white area at B2 has more than two numbers. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow the white area at B2 has more than two numbers. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the white area at B2 has more than two numbers. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "Suppose D3 is a white cell.\nNow A1 and B4 can no longer connect. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 11
    { hint: "Suppose D1 is a white cell.\nNow the white area at D1 is too big for its numbers. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 12
    { hint: "Suppose F1 is a white cell.\nNow the white area at E1 is too big for its numbers. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 13
    { hint: "Suppose F2 is a white cell.\nNow the white area at E1 is too big for its numbers. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 14
    { hint: "Suppose E3 is a white cell.\nNow the white area at E1 is too big for its numbers. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 15
    { hint: "Suppose F3 is a white cell.\nNow A1 and F1 can no longer connect. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nNow the white area at A4 is closed, but it does not have two numbers. So A5 is a white cell.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose B5 is a white cell.\nNow A1 and B4 can no longer connect. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 18
    { hint: "Suppose D5 is a white cell.\nNow A1 and B4 can no longer connect. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 19
    { hint: "Suppose E5 is a white cell.\nNow the white area at E5 is too big for its numbers. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 20
    { hint: "Suppose F5 is a white cell.\nNow the white area at F5 is too big for its numbers. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 21
    { hint: "Suppose D6 is a white cell.\nNow the white area at D6 is too big for its numbers. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 22
    { hint: "Suppose E4 is a shaded cell.\nThen F4 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at F4 is closed, but it does not have two numbers. So E4 is a white cell.",
      set: [[22,2]] },
    // 23
    { hint: "Suppose F4 is a white cell.\nNow A1 and B4 can no longer connect. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 24
    { hint: "Suppose C5 is a shaded cell.\nNow the white area at C4 is closed, but its size is not between 3 and 6. So C5 is a white cell.",
      set: [[26,2]] },
    // 25
    { hint: "Suppose B6 is a white cell.\nNow A1 and B4 can no longer connect. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 26
    { hint: "Suppose C6 is a white cell.\nNow A1 and B4 can no longer connect. So C6 is a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
