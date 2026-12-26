// Kuroshuto, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLjcuLjEuLi4uOC4uLjM1Li4uLi4uLi4uLi4uMy4uLjIuMy43NS4yLi4uLjQ1Li4uLi41LjUuLi4uLi4uLjQuLi41MzUuLi4xMzczLi4xLjEuIn19',
  steps: [
    // 1
    { hint: "Exactly one cell 8 steps from this 8 is shaded, and only this one is left.",
      set: [[17,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 3
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[64,1]] },
    // 4
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[59,1]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 7
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[28,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 11
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[49,1]] },
    // 12
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[41,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 15
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[10,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 18
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[39,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 21
    { hint: "One cell 4 steps from this 4 is already shaded. The others stay white.",
      set: [[7,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 23
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[47,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[56,2]] },
    // 26
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[20,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 30
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[6,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 32
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[3,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 36
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[45,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[54,2]] },
    // 38
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[0,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[68,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 41
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[70,2]] },
    // 42
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[69,2]] },
    // 43
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[22,1]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 45
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[75,2]] },
    // 46
    { hint: "One cell 7 steps from this 7 is already shaded. The others stay white.",
      set: [[80,2]] },
    // 47
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[62,1]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 49
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[78,1]] },
    // 50
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[76,2]] },
    // 51
    { hint: "Suppose A3 is a shaded cell.\nNow B1 and A2 can no longer connect. So A3 is a white cell.",
      set: [[18,2]] },
    // 52
    { hint: "Suppose G6 is a shaded cell.\nNow B1 and F6 can no longer connect. So G6 is a white cell.",
      set: [[51,2]] },
    // 53
    { hint: "Suppose D7 is a shaded cell.\nNow B1 and D6 can no longer connect. So D7 is a white cell.",
      set: [[57,2]] },
    // 54
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
