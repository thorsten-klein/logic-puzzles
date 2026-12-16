// Scrin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjYsImMiOjYsIm8iOiIwLDAsMCw0LDAsMCwwLDAsMCwwLDAsMSw0LDAsMCwyLDAsMCwwLDAsMCwwLDAsMSwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nNow no rectangle of 3 cells fits the 3 at D1.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow no rectangle of 3 cells fits the 3 at A3.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the rectangle with the 3 at A3 is bigger than 3.\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nNow the rectangle with the 3 at D1 is bigger than 3.\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 7
    { hint: "Suppose C3 is a shaded cell.\nNow the rectangle with the 1 at D3 is bigger than 1.\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nNow the rectangle with the 1 at D3 is bigger than 1.\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose F3 is a shaded cell.\nNow the rectangle at F2 holds two circles.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 10
    { hint: "Suppose C4 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at B5.\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose D4 is a shaded cell.\nNow the rectangle with the 1 at D3 is bigger than 1.\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose E2 is a white cell.\nNow the rectangle at D3 can no longer touch two others at its corners.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 13
    { hint: "Suppose A1 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at D1.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow no rectangle of 3 cells fits the 3 at D1.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose E1 is a shaded cell.\nNow the shaded cells at B1 can no longer form a rectangle.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 16
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded cells at F1 can no longer form a rectangle.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 17
    { hint: "Suppose A4 is a white cell.\nNow no rectangle of 3 cells fits the 3 at A3.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 18
    { hint: "Suppose B4 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 19
    { hint: "Suppose E4 is a white cell.\nNow the rectangle at D3 can no longer touch two others at its corners.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose A5 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose C5 is a white cell.\nNow no rectangle of 3 cells fits the 3 at B5.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 22
    { hint: "Suppose D5 is a white cell.\nNow no rectangle of 3 cells fits the 3 at B5.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
