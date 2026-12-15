// Golem Grad, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4xLi4uLi4uLi4uNS4uMS4uLi4uLi4uLi4uLi4uLi4uLi4uLjMuLjIuLi4uLi4uLi4iLCJvIjoiMTAwMDAwMDAxMTAwMDEwMTAwMDEwMDAwMTAwMDAwMTEwMTAxMDAxMDEwMDEwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 4
    { hint: "A snake end needs a shaded neighbour.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 12
    { hint: "Suppose A5 is a white cell.\nThen A7 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 14
    { hint: "Suppose E5 is a shaded cell.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 16
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 17
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[12,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 20
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose G4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 24
    { hint: "Suppose G5 is a shaded cell.\nThen G6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 25
    { hint: "Suppose G6 is a shaded cell.\nThen G7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 26
    { hint: "Suppose G7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 27
    { hint: "Suppose C7 is a white cell.\nThen A7 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
