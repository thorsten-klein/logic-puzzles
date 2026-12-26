// Kuroshuto, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLjEuLjY1MzYuLi4uLi4uNS42NTUuLi4uLi4uLi4uLjE0Li4uMS4zLi4uLi40LjQuMzYuLi4uLi40My4uLjUuLiJ9fQ',
  steps: [
    // 1
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[52,1]] },
    // 2
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[55,1]] },
    // 3
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[10,2]] },
    // 4
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[23,1]] },
    // 5
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[58,2]] },
    // 6
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[59,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 8
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[39,2],[30,2]] },
    // 9
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[3,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 12
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 14
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[9,2]] },
    // 15
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[45,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 18
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[24,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[54,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 25
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[33,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 28
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[21,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 32
    { hint: "Suppose A6 is a shaded cell.\nNow B1 and A5 can no longer connect. So A6 is a white cell.",
      set: [[40,2]] },
    // 33
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[12,1]] },
    // 34
    { hint: "Suppose G2 is a shaded cell.\nNow B1 and E1 can no longer connect. So G2 is a white cell.",
      set: [[14,2]] },
    // 35
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[42,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 38
    { hint: "Suppose G8 is a shaded cell.\nNow B1 and H8 can no longer connect. So G8 is a white cell.",
      set: [[62,2]] },
    // 39
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
