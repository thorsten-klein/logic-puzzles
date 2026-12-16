// Scrin, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('scrin', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2NyaW4iLCJkIjp7InIiOjcsImMiOjcsIm8iOiIwLDMsMCwwLDAsMCwwLDMsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw3LDAsMCw1LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nNow the rectangle at A1 holds two circles.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow no rectangle of 2 cells fits the 2 at B1.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose D1 is a shaded cell.\nNow the rectangle at B1 holds two circles.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose B2 is a shaded cell.\nNow the shaded cells at B1 can no longer form a rectangle.\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded cells at B1 can no longer form a rectangle.\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow no rectangle of 2 cells fits the 2 at A2.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 7
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded cells at A2 can no longer form a rectangle.\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at D2.\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose A4 is a shaded cell.\nNow the rectangle with the 2 at A2 is bigger than 2.\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nNow the rectangle at A2 can no longer touch two others at its corners.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 11
    { hint: "Suppose C3 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at C5.\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 12
    { hint: "Suppose C4 is a white cell.\nNow no rectangle of 6 cells fits the 6 at C5.\nThat is not possible, so C4 must be a shaded cell.",
      set: [[23,1]] },
    // 13
    { hint: "Suppose E1 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at D2.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 14
    { hint: "Suppose F1 is a shaded cell.\nNow no rectangle of 3 cells fits the 3 at D2.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 15
    { hint: "Suppose E2 is a white cell.\nNow no rectangle of 3 cells fits the 3 at D2.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 16
    { hint: "Suppose F2 is a white cell.\nNow no rectangle of 3 cells fits the 3 at D2.\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 17
    { hint: "Suppose G2 is a shaded cell.\nNow the rectangle with the 3 at D2 is bigger than 3.\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 18
    { hint: "Suppose G1 is a shaded cell.\nNow the rectangle at G1 can no longer touch two others at its corners.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded cells at D2 can no longer form a rectangle.\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 20
    { hint: "Suppose F3 is a shaded cell.\nNow the shaded cells at D2 can no longer form a rectangle.\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose G3 is a white cell.\nNow the rectangle at D2 can no longer touch two others at its corners.\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 22
    { hint: "Suppose G4 is a shaded cell.\nNow no rectangle of 4 cells fits the 4 at F5.\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose F4 is a white cell.\nNow the rectangle at G3 can no longer touch two others at its corners.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 24
    { hint: "Suppose D4 is a shaded cell.\nNow no rectangle of 4 cells fits the 4 at F5.\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose E4 is a white cell.\nNow no rectangle of 4 cells fits the 4 at F5.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 26
    { hint: "Suppose A5 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at C5.\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 27
    { hint: "Suppose B5 is a white cell.\nNow the shaded cells at B4 can no longer form a rectangle.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 28
    { hint: "Suppose D5 is a shaded cell.\nNow the shaded cells at B4 can no longer form a rectangle.\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 29
    { hint: "Suppose E5 is a white cell.\nNow the shaded cells at E4 can no longer form a rectangle.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose G5 is a shaded cell.\nNow the shaded cells at E4 can no longer form a rectangle.\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 31
    { hint: "Suppose A6 is a shaded cell.\nNow no rectangle of 6 cells fits the 6 at C5.\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 32
    { hint: "Suppose B6 is a white cell.\nNow no rectangle of 6 cells fits the 6 at C5.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 33
    { hint: "Suppose C6 is a white cell.\nNow the shaded cells at B4 can no longer form a rectangle.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 34
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded cells at B4 can no longer form a rectangle.\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 35
    { hint: "Suppose E6 is a shaded cell.\nNow the rectangle at E4 holds two circles.\nThat is not possible, so E6 must be a white cell.",
      set: [[39,2]] },
    // 36
    { hint: "Suppose F6 is a shaded cell.\nNow the shaded cells at E4 can no longer form a rectangle.\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 37
    { hint: "Suppose G6 is a white cell.\nNow the rectangle at E4 can no longer touch two others at its corners.\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
    // 38
    { hint: "Suppose B7 is a shaded cell.\nNow the rectangle with the 6 at C5 is bigger than 6.\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 39
    { hint: "Suppose A7 is a shaded cell.\nNow the rectangle at A7 can no longer touch two others at its corners.\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 40
    { hint: "Suppose C7 is a shaded cell.\nNow the shaded cells at B4 can no longer form a rectangle.\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 41
    { hint: "Suppose D7 is a white cell.\nNow the rectangle at B4 can no longer touch two others at its corners.\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 42
    { hint: "Suppose F7 is a white cell.\nNow the rectangle at D7 can no longer touch two others at its corners.\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
