// Tasukuea, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tasukuea', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGFzdWt1ZWEiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uLi4uLjAwLi4uLj8_MDAuLjAxLi4uLjA0Li4wMC4uLi4uLjA0Li4uLi4uMDEuLjA1MDAuLi4uLi4wNS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAwMDAuLi4uLi4wNDA0Li4uLi4uMDQuLi4uLi4uLi4uMDAuLjAwLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "A \"?\" needs a shaded square next to it.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[16,2]] },
    // 7
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 10
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 13
    { hint: "Suppose C6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 14
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 15
    { hint: "Suppose D7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 16
    { hint: "Suppose E7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[52,2]] },
    // 17
    { hint: "Suppose G7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[54,1]] },
    // 18
    { hint: "Suppose C8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 19
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[40,1]] },
    // 20
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[41,1]] },
    // 21
    { hint: "Suppose E8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 22
    { hint: "Suppose G8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a white cell.",
      set: [[62,2]] },
    // 23
    { hint: "Suppose F1 is a shaded cell.\nThen G2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 24
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 25
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[21,1]] },
    // 26
    { hint: "Suppose E4 is a white cell.\nThen F4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 27
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[29,1]] },
    // 28
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[22,2]] },
    // 29
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[37,2]] },
    // 30
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[11,2]] },
    // 31
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 32
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 33
    { hint: "Suppose H4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[31,1]] },
    // 34
    { hint: "Suppose A5 is a white cell.\nThen B5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[32,1]] },
    // 35
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[33,1]] },
    // 36
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[24,2]] },
    // 37
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 38
    { hint: "Suppose C7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 39
    { hint: "Suppose A8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 40
    { hint: "Suppose B8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 41
    { hint: "Suppose G5 is a shaded cell.\nThen H5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[38,2]] },
    // 42
    { hint: "Suppose H5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 43
    { hint: "Suppose H7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a shaded cell.",
      set: [[55,1]] },
    // 44
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[63,2]] },
    // 45
    { hint: "Suppose G6 is a white cell.\nThen H6 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[46,1]] },
    // 46
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
