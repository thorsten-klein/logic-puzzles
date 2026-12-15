// Kuroshuto, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4zMy4uNC4uLi4uLjEuMS4uLjIuLi41LjEuMS4uLi4xLi41In19',
  steps: [
    // 1
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[18,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nThen B2, D2 and C3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at B3: One cell 1 steps from this 1 is already shaded. The others stay white.\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose B1 is a shaded cell.\nThen A1 and B2 are white cells, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since exactly one cell 3 steps from this 3 is shaded, and only this one is left.\nThen C3 is a shaded cell, since exactly one cell 1 steps from this 1 is shaded, and only this one is left.\nThen C4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at D3: One cell 1 steps from this 1 is already shaded. The others stay white.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose F1 is a white cell.\nThen C4 is a shaded cell, since exactly one cell 3 steps from this 3 is shaded, and only this one is left.\nThen C3, D4 and C5 are white cells, since shaded cells must never touch by a side.\nThen B6 is a shaded cell, since exactly one cell 1 steps from this 1 is shaded, and only this one is left.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nThen D6 is a white cell, since one cell 1 steps from this 1 is already shaded. The others stay white.\nNow a rule is broken at F6: One cell 5 steps from this 5 is already shaded. The others stay white.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 7
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[20,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 10
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[30,2]] },
    // 11
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[10,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose B2 is a shaded cell.\nThen C3 is a white cell, since one cell 1 steps from this 1 is already shaded. The others stay white.\nThen D4 is a shaded cell, since exactly one cell 1 steps from this 1 is shaded, and only this one is left.\nNow a rule is broken at B4: One cell 2 steps from this 2 is already shaded. The others stay white.\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 16
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[14,1]] },
    // 17
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[21,2]] },
    // 18
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 19
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[31,1]] },
    // 20
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[26,2]] },
    // 21
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[33,2]] },
    // 22
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
