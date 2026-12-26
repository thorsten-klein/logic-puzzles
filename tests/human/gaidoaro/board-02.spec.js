// Gaidoaro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gaidoaro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2FpZG9hcm8iLCJkIjp7InIiOjYsImMiOjYsInMiOjIxLCJhIjoiMy4uLi4uLi4zLi4uLi4uLi4xMC4uLjIuLi4wLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[1,2]] },
    // 2
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[9,2]] },
    // 3
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[23,2]] },
    // 4
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[12,2]] },
    // 5
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[20,2]] },
    // 6
    { hint: "Suppose E3 is a white cell.\nNow the white cells form a loop. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose F2 is a white cell.\nNow the white cells form a loop. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nNow A1 and F1 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose D1 is a white cell.\nNow the white cells form a loop. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose B2 is a white cell.\nNow the white cells form a loop. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 17
    { hint: "Suppose C3 is a white cell.\nNow the white cells form a loop. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 18
    { hint: "Suppose B4 is a white cell.\nNow the white cells form a loop. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nNow the white cells form a loop. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 22
    { hint: "Suppose D5 is a white cell.\nNow the white cells form a loop. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 25
    { hint: "Suppose F5 is a white cell.\nNow the white cells form a loop. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 27
    { hint: "Suppose B6 is a shaded cell.\nNow A1 and A6 can no longer connect. So B6 is a white cell.",
      set: [[31,2]] },
    // 28
    { hint: "Suppose C6 is a white cell.\nNow the white cells form a loop. So C6 is a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
