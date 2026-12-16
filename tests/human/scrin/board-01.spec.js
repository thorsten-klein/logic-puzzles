// Scrin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjUsImMiOjUsIm8iOiIwLDAsMCwzLDAsNywwLDAsMCw0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow no rectangle of 2 cells fits the 2 at D1.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at A2.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose C1 is a white cell.\nNow no rectangle of 2 cells fits the 2 at D1.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 4
    { hint: "Suppose E1 is a shaded cell.\nNow the rectangle at C1 holds two circles.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 5
    { hint: "Suppose B2 is a white cell.\nNow no rectangle of 6 cells fits the 6 at A2.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 6
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose A3 is a white cell.\nNow no rectangle of 6 cells fits the 6 at A2.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 9
    { hint: "Suppose B3 is a white cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 10
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at E2.\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow no rectangle of 3 cells fits the 3 at E2.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose A4 is a white cell.\nNow no rectangle of 6 cells fits the 6 at A2.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 15
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 16
    { hint: "Suppose D4 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at E2.\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nNow no rectangle of 3 cells fits the 3 at E2.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 18
    { hint: "Suppose A5 is a shaded cell.\nNow the rectangle with the 6 at A2 is bigger than 6.\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose B5 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose C5 is a white cell.\nNow the rectangle at A2 can no longer touch two others at its corners.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 21
    { hint: "Suppose D5 is a white cell.\nNow the rectangle at C5 can no longer touch two others at its corners.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
