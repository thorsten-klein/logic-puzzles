// Kuroshuto, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIuLi4uMi4uLi4xLi4uLjUxNi4uLi4uLi4uNDIuLi4zLjUuLjQ0Li4uLi4zMS4uLjQyLjcuLjQxLi4uLjgyLi4zLi4uLjIuLi4uLi40Li4uLi4uMzMuLi4uLi42Li4uMi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[5,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 3
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[37,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 5
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[76,1]] },
    // 6
    { hint: "One cell 6 steps from this 6 is already shaded. The others stay white.",
      set: [[10,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 8
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[57,1]] },
    // 9
    { hint: "One cell 4 steps from this 4 is already shaded. The others stay white.",
      set: [[13,2],[93,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[56,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[67,2]] },
    // 13
    { hint: "Exactly one cell 8 steps from this 8 is shaded, and only this one is left.",
      set: [[51,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[66,2]] },
    // 18
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[33,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 20
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[0,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 22
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[44,2]] },
    // 23
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[88,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[86,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[78,2]] },
    // 27
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[85,1]] },
    // 28
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[80,1]] },
    // 29
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[40,2],[62,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[70,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[81,2]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[84,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[95,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[87,2]] },
    // 35
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[7,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 38
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[19,1]] },
    // 39
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[64,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 42
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[55,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[65,2]] },
    // 45
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[21,1]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 50
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[39,1]] },
    // 51
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[89,2]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[98,2]] },
    // 54
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[96,1]] },
    // 55
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[74,2],[92,2]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[97,2]] },
    // 57
    { hint: "Suppose B10 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B10 must be a white cell.",
      set: [[91,2]] },
    // 58
    { hint: "Suppose C1 is a white cell.\nThen E3 is a shaded cell, since exactly one cell 2 steps from this 2 is shaded, and only this one is left.\nThen G5 and I3 are white cells, since one cell 2 steps from this 2 is already shaded. The others stay white.\nNow a rule is broken at I5: One cell 2 steps from this 2 is already shaded. The others stay white.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 59
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 60
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 61
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 62
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[24,2]] },
    // 63
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[72,1]] },
    // 64
    { hint: "Shaded cells must never touch by a side.",
      set: [[71,2]] },
    // 65
    { hint: "Shaded cells must never touch by a side.",
      set: [[73,2]] },
    // 66
    { hint: "Exactly one cell 4 steps from this 4 is shaded, and only this one is left.",
      set: [[79,1]] },
    // 67
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 68
    { hint: "Suppose J10 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J10 must be a white cell.",
      set: [[99,2]] },
    // 69
    { hint: "Suppose I3 is a shaded cell.\nThen G5 is a white cell, since one cell 2 steps from this 2 is already shaded. The others stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a white cell.",
      set: [[28,2]] },
    // 70
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
