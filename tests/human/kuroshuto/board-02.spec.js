// Kuroshuto, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi41Mi40LjEuLi4uLi4uLi4uNC4uLi4uNDIxLjMuLi4uLi41In19',
  steps: [
    // 1
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[32,1]] },
    // 2
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[22,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 6
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 9
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[15,1]] },
    // 10
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[29,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 13
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[20,2],[27,2]] },
    // 14
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[13,1]] },
    // 15
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[8,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 18
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[10,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 23
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
