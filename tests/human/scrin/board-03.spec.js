// Scrin, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjYsImMiOjYsIm8iOiIwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDQsMCwyLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nNow the rectangle with the 1 at D1 is bigger than 1.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose E1 is a shaded cell.\nNow the rectangle with the 1 at D1 is bigger than 1.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose D2 is a shaded cell.\nNow the rectangle with the 1 at D1 is bigger than 1.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the rectangle at D1 can no longer touch two others at its corners.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nNow the rectangle at D1 can no longer touch two others at its corners.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose F2 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at E4.\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose F1 is a shaded cell.\nNow the rectangle at F1 can no longer touch two others at its corners.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose D3 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at E4.\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nNow no rectangle of 3 cells fits the 3 at E4.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose F3 is a shaded cell.\nNow the shaded cells at E2 can no longer form a rectangle.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nNow the rectangle with the 1 at A5 is bigger than 1.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 12
    { hint: "Suppose D4 is a shaded cell.\nNow the shaded cells at E2 can no longer form a rectangle.\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose F4 is a shaded cell.\nNow the shaded cells at E2 can no longer form a rectangle.\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 14
    { hint: "Suppose B5 is a shaded cell.\nNow the rectangle with the 1 at A5 is bigger than 1.\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 15
    { hint: "Suppose C5 is a shaded cell.\nNow the rectangle with the 1 at D5 is bigger than 1.\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 16
    { hint: "Suppose E5 is a shaded cell.\nNow the shaded cells at E2 can no longer form a rectangle.\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose F5 is a shaded cell.\nNow the rectangle at E2 touches more than two others.\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 18
    { hint: "Suppose A6 is a shaded cell.\nNow the rectangle with the 1 at A5 is bigger than 1.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 19
    { hint: "Suppose B4 is a white cell.\nNow the rectangle at A5 can no longer touch two others at its corners.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 20
    { hint: "Suppose A3 is a shaded cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 21
    { hint: "Suppose B6 is a white cell.\nNow the rectangle at A5 can no longer touch two others at its corners.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 22
    { hint: "Suppose C6 is a white cell.\nNow the rectangle at B6 can no longer touch two others at its corners.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
