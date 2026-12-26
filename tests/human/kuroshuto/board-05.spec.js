// Kuroshuto, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshuto', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NodXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiI2NC4xMi4uMzk1Li4uLi4uLjI1Li4uNjMuNi4uMi4uMi4xNjUuLi4uMS4yLi4yLjEuMi4uLi4uLi4xLi4uLjEzLi4uLi4uOS4uLjEuMS4uLi4uLi4uLi43Li4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[37,1]] },
    // 2
    { hint: "Exactly one cell 9 steps from this 9 is shaded, and only this one is left.",
      set: [[98,1]] },
    // 3
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[59,1]] },
    // 4
    { hint: "One cell 2 steps from this 2 is already shaded. The others stay white.",
      set: [[15,2],[19,2]] },
    // 5
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[82,1]] },
    // 6
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[85,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 8
    { hint: "Exactly one cell 6 steps from this 6 is shaded, and only this one is left.",
      set: [[94,1]] },
    // 9
    { hint: "One cell 5 steps from this 5 is already shaded. The others stay white.",
      set: [[30,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 12
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[44,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 14
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[32,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[54,2]] },
    // 16
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[65,1]] },
    // 17
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[46,2],[48,2]] },
    // 18
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[26,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 20
    { hint: "One cell 3 steps from this 3 is already shaded. The others stay white.",
      set: [[53,2],[20,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 24
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[29,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[64,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[66,2]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[75,2]] },
    // 29
    { hint: "Exactly one cell 9 steps from this 9 is shaded, and only this one is left.",
      set: [[79,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[72,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[78,2]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[89,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[81,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[83,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[92,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[84,2]] },
    // 37
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[73,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[86,2]] },
    // 39
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[77,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[67,2]] },
    // 41
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[56,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[95,2]] },
    // 43
    { hint: "Exactly one cell 7 steps from this 7 is shaded, and only this one is left.",
      set: [[80,1]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[90,2]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[88,2]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[93,2]] },
    // 47
    { hint: "Exactly one cell 3 steps from this 3 is shaded, and only this one is left.",
      set: [[60,1]] },
    // 48
    { hint: "One cell 6 steps from this 6 is already shaded. The others stay white.",
      set: [[6,2]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 50
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[41,1]] },
    // 51
    { hint: "One cell 4 steps from this 4 is already shaded. The others stay white.",
      set: [[5,2]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 53
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[11,1]] },
    // 54
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 57
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 58
    { hint: "Exactly one cell 1 steps from this 1 is shaded, and only this one is left.",
      set: [[52,1]] },
    // 59
    { hint: "Shaded cells must never touch by a side.",
      set: [[97,2]] },
    // 60
    { hint: "Shaded cells must never touch by a side.",
      set: [[99,2]] },
    // 61
    { hint: "Suppose I7 is a shaded cell.\nNow A1 and J7 can no longer connect. So I7 is a white cell.",
      set: [[68,2]] },
    // 62
    { hint: "Exactly one cell 5 steps from this 5 is shaded, and only this one is left.",
      set: [[13,1]] },
    // 63
    { hint: "One cell 1 steps from this 1 is already shaded. The others stay white.",
      set: [[2,2]] },
    // 64
    { hint: "Exactly one cell 2 steps from this 2 is shaded, and only this one is left.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
