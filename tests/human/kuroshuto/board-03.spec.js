// Kuroshuto, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLi41Li4uLi4uLi4uLjMuLi42Li4uLi4uLjMyLjQxLi4xLi40Li4uLjI1Li4zMi4uNC4yLi42Li4uNzQ1Li4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[23,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 5
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[5,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 8
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[1,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 11
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[49,2]] },
    // 12
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[46,2]] },
    // 13
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[62,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[54,2]] },
    // 15
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[19,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 20
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[47,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 22
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[3,1]] },
    // 23
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[61,2],[43,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 26
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 27
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 28
    { hint: "Suppose A4 is a white cell.\nThen E8 is a shaded cell, since exactly one cell 4 steps from this 4 is shaded, and only this one is left.\nThen B5 is a shaded cell, since exactly one cell 1 steps from this 1 is shaded, and only this one is left.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nThen E7 is a shaded cell, since exactly one cell 2 steps from this 2 is shaded, and only this one is left.\nThen D7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at E7 and E8: Shaded cells must never touch by a side.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[24,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 30
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[10,2],[42,2]] },
    // 31
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[7,1]] },
    // 32
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[37,1]] },
    // 33
    { hint: "One cell 4 steps from this 4 is already shaded. The others stay white.",
      set: [[60,2]] },
    // 34
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[21,2],[30,2]] },
    // 35
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[33,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 38
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[56,2]] },
    // 39
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
