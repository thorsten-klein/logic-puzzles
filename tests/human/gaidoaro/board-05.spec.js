// Gaidoaro, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gaidoaro', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FpZG9hcm8iLCJkIjp7InIiOjksImMiOjksInMiOjM3LCJhIjoiLi4uLi4uLi4uLi4uLi4zLi4uLjEuLi4uLi4uLi4uLi4uMS4uLi4uLi4uLjEuLi4uLi4uLi4uLi4uMC4uLi4yMS4zLi4uLi4uLi4uLjAuLi4uIn19',
  steps: [
    // 1
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[15,2]] },
    // 2
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[28,2]] },
    // 3
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[42,2]] },
    // 4
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[52,2]] },
    // 5
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[48,2]] },
    // 6
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[61,2]] },
    // 7
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[72,2]] },
    // 8
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[66,2]] },
    // 9
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[67,2]] },
    // 10
    { hint: "Suppose H4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[34,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[51,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 16
    { hint: "Suppose I6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be a shaded cell.",
      set: [[53,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 18
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[56,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 21
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[58,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[59,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[41,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 27
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[31,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 30
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[39,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 32
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[29,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 34
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[46,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 36
    { hint: "Suppose F8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a shaded cell.",
      set: [[68,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 39
    { hint: "Suppose H8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a shaded cell.",
      set: [[70,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[79,2]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[71,2]] },
    // 42
    { hint: "Suppose D9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D9 must be a shaded cell.",
      set: [[75,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[74,2]] },
    // 44
    { hint: "Suppose G9 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G9 must be a shaded cell.",
      set: [[78,1]] },
    // 45
    { hint: "Suppose I9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a white cell.",
      set: [[80,2]] },
    // 46
    { hint: "Suppose D3 is a shaded cell.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[21,2]] },
    // 47
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[23,1]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 49
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[13,1]] },
    // 50
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 51
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 52
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[11,1]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 54
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 55
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[16,1]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 57
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 58
    { hint: "Suppose I3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a shaded cell.",
      set: [[26,1]] },
    // 59
    { hint: "Suppose I1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 60
    { hint: "Suppose G1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 61
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 62
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 63
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 64
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 65
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[9,2]] },
    // 66
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[18,1]] },
    // 67
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 68
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[36,1]] },
    // 69
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[54,2]] },
    // 70
    { hint: "Suppose B8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a shaded cell.",
      set: [[64,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
