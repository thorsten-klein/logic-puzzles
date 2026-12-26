// Nuraf, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuraf', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyYWYiLCJkIjp7InIiOjYsImMiOjYsImciOiI5Li4uLi4uNi4uMzEuLjQuLi4uLjEuMS4uLi4uMy4uLjEzLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is too big for its numbers. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose F1 is a white cell.\nNow the white area at F1 is too big for its numbers. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose C2 is a white cell.\nNow the white area at B2 has more than two numbers. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "Suppose D1 is a white cell.\nNow E1 and C2 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 5
    { hint: "Suppose D2 is a white cell.\nNow the white area at D2 is too big for its numbers. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose B1 is a shaded cell.\nNow the white area at C1 is closed, but it does not have two numbers. So B1 is a white cell.",
      set: [[1,2]] },
    // 8
    { hint: "Suppose B3 is a white cell.\nNow the white area at A1 has more than two numbers. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 9
    { hint: "Suppose A2 is a shaded cell.\nNow the white area at A1 is closed, but its size is not between 6 and 9. So A2 is a white cell.",
      set: [[6,2]] },
    // 10
    { hint: "Suppose A3 is a shaded cell.\nNow the white area at A1 is closed, but its size is not between 6 and 9. So A3 is a white cell.",
      set: [[12,2]] },
    // 11
    { hint: "Suppose D3 is a white cell.\nNow D1 and B3 can no longer connect. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow the white area at E2 has more than two numbers. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 13
    { hint: "Suppose F3 is a white cell.\nNow the white area at E2 is too big for its numbers. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 14
    { hint: "Suppose A4 is a shaded cell.\nNow the white area at A1 is closed, but its size is not between 6 and 9. So A4 is a white cell.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose B4 is a white cell.\nNow the white area at A1 has more than two numbers. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 16
    { hint: "Suppose D4 is a white cell.\nNow the white area at C3 has more than two numbers. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 17
    { hint: "Suppose F4 is a white cell.\nNow the white area at E4 is too big for its numbers. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nNow D1 and B3 can no longer connect. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 19
    { hint: "Suppose C5 is a white cell.\nNow the white area at C3 has more than two numbers. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 20
    { hint: "Suppose D5 is a white cell.\nNow the white area at E4 has more than two numbers. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 21
    { hint: "Suppose F5 is a white cell.\nNow the white area at E4 is too big for its numbers. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 22
    { hint: "Suppose B6 is a white cell.\nNow the white area at B6 is too big for its numbers. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 23
    { hint: "Suppose E6 is a white cell.\nNow the white area at E4 has more than two numbers. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 24
    { hint: "Suppose F6 is a white cell.\nNow the white area at F6 is closed, but it does not have two numbers. So F6 is a shaded cell.",
      set: [[35,1]] },
    // 25
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since no 2×2 block may be all shaded.\nNow the white area at A6 is closed, but it does not have two numbers. So A5 is a white cell.",
      set: [[24,2]] },
    // 26
    { hint: "Suppose A6 is a white cell.\nNow the white area at A1 is too big for its numbers. So A6 is a shaded cell.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
