// Nuraf, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuraf', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyYWYiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4xLjMuLjMuMS4uLi4uLjEzLjMxIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the white area at B1 is too big for its numbers. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the white area at D1 is too big for its numbers. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow the white area at A2 is too big for its numbers. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose A1 is a white cell.\nNow the white area at A1 is closed, but it does not have two numbers. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the white area at B2 has more than two numbers. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose C1 is a white cell.\nNow the white area at C1 is closed, but it does not have two numbers. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 7
    { hint: "Suppose E2 is a white cell.\nNow the white area at D2 is too big for its numbers. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nNow the white area at E1 is closed, but it does not have two numbers. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose A3 is a white cell.\nNow the white area at B2 is too big for its numbers. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 10
    { hint: "Suppose C3 is a white cell.\nNow the white area at B2 has more than two numbers. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose E3 is a white cell.\nNow the white area at D2 is too big for its numbers. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nNow the white area at A4 is too big for its numbers. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose B4 is a white cell.\nNow the white area at B2 has more than two numbers. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 14
    { hint: "Suppose D4 is a white cell.\nNow the white area at D2 has more than two numbers. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow the white area at E4 is too big for its numbers. So E4 is a shaded cell.",
      set: [[19,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow the white area at A5 has more than two numbers. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose C4 is a white cell.\nNow the white area at C4 is closed, but it does not have two numbers. So C4 is a shaded cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
