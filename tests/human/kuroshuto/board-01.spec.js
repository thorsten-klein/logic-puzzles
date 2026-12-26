// Kuroshuto, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMzQuLi4yLi4xMS4uLi4yLi4uLjIzLiJ9fQ',
  steps: [
    // 1
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[20,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 4
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[24,2]] },
    // 5
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 8
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[18,2]] },
    // 9
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[6,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 11
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[16,2],[10,2]] },
    // 12
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[13,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 14
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
