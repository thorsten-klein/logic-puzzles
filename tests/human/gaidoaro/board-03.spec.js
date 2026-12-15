// Gaidoaro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gaidoaro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ2FpZG9hcm8iLCJkIjp7InIiOjcsImMiOjcsInMiOjQzLCJhIjoiMS4uLi4uLi4uMy4uLi4uMC4uLi4uLi4uLi4uLi4uLi4wLi4uLi4zLi4yLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[7,2]] },
    // 2
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[10,2]] },
    // 3
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[8,2]] },
    // 4
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[25,2]] },
    // 5
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[39,2]] },
    // 6
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[40,2]] },
    // 7
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 16
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 19
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 22
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[33,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 27
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 30
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[27,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 32
    { hint: "Suppose G1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 33
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 36
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 38
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 40
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 41
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
