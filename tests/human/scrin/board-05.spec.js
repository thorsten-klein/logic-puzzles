// Scrin, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjcsImMiOjcsIm8iOiIwLDAsMCwwLDAsMCwwLDAsMCw3LDAsMCwwLDAsMCw3LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDcsMCwwLDAsNCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at C2.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow no rectangle of 6 cells fits the 6 at C2.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose D1 is a white cell.\nNow no rectangle of 6 cells fits the 6 at C2.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose E1 is a white cell.\nNow no rectangle of 6 cells fits the 6 at C2.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 5
    { hint: "Suppose F1 is a shaded cell.\nNow the rectangle with the 6 at C2 is bigger than 6.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 6
    { hint: "Suppose A2 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at B3.\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose A1 is a shaded cell.\nNow the rectangle at A1 can no longer touch two others at its corners.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose B2 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose D2 is a white cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[10,1]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 11
    { hint: "Suppose F2 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose A3 is a white cell.\nNow no rectangle of 6 cells fits the 6 at B3.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded cells at C1 can no longer form a rectangle.\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 16
    { hint: "Suppose F3 is a white cell.\nNow the rectangle at C1 can no longer touch two others at its corners.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 17
    { hint: "Suppose A4 is a white cell.\nNow no rectangle of 6 cells fits the 6 at B3.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 18
    { hint: "Suppose B4 is a white cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 19
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nNow no rectangle of 6 cells fits the 6 at B3.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose B5 is a white cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 22
    { hint: "Suppose C5 is a shaded cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose E5 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[33,1]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nNow the rectangle with the 6 at B3 is bigger than 6.\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose B6 is a shaded cell.\nNow the shaded cells at A3 can no longer form a rectangle.\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 27
    { hint: "Suppose C6 is a white cell.\nNow the rectangle at A3 can no longer touch two others at its corners.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 28
    { hint: "Suppose D5 is a shaded cell.\nNow the shaded cells at D5 can no longer form a rectangle.\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 29
    { hint: "Suppose E6 is a white cell.\nNow no rectangle of 3 cells fits the 3 at D6.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 30
    { hint: "Suppose G2 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 31
    { hint: "Suppose G1 is a shaded cell.\nNow the rectangle at G1 can no longer touch two others at its corners.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 32
    { hint: "Suppose G3 is a white cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 33
    { hint: "Suppose E4 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 34
    { hint: "Suppose D4 is a shaded cell.\nNow the rectangle at D4 can no longer touch two others at its corners.\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 35
    { hint: "Suppose F4 is a white cell.\nNow no rectangle of 6 cells fits the 6 at G5.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 36
    { hint: "Suppose G4 is a white cell.\nNow the shaded cells at F3 can no longer form a rectangle.\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
