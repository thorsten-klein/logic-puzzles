// Kuroshuto, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLjguMzgzLi4uLi4uLjQyLjEuLi4uMy4uNC4uLi4uLi4yLjE0Li4uLjIuNi4uNy4uMS4uMi4xNjEuLi4zMi4xLi4xLi41Li4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Exactly one cell 8 steps from this 8 is shaded, and only this one is left.",
      set: [[73,1]] },
    // 2
    { hint: "Exactly one cell 8 steps from this 8 is shaded, and only this one is left.",
      set: [[76,1]] },
    // 3
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[12,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 5
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[18,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 9
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[20,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 11
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[36,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 13
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[52,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 16
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[44,2]] },
    // 17
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 18
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[30,2],[6,2]] },
    // 19
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[50,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 22
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[17,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 24
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[2,1]] },
    // 25
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[7,2],[25,2],[15,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 27
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[33,1]] },
    // 28
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[69,2]] },
    // 29
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[56,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 31
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[46,2],[64,2]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 33
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[39,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 35
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[71,1]] },
    // 36
    { hint: "One cell 4 steps from this 4 is already shaded. The others stay white.",
      set: [[31,2]] },
    // 37
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[74,2],[66,2]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[67,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[70,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[80,2]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[72,2]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[75,2]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 44
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[10,2]] },
    // 45
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[28,2]] },
    // 46
    { hint: "Suppose F3 is a white cell.\nThen A8 is a shaded cell, since exactly one cell 5 steps from this 5 is shaded, and only this one is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[23,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 48
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
