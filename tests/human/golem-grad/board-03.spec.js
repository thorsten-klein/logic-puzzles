// Golem Grad, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLi4uLi4uLi4uLi4uLi40Li4uMi4uLi4uLi4uMS4uLi4uLi4uLi4uLjQuLi4iLCJvIjoiMDEwMDEwMTEwMDAxMDAwMDAxMDAwMDAwMTAwMTExMTAwMTAwMDAwMDAwMDEwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 3
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 5
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 6
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 13
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[15,1]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[21,2]] },
    // 16
    { hint: "Suppose A3 is a white cell.\nThen A1 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[20,1]] },
    // 19
    { hint: "Suppose F1 is a shaded cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "Suppose F2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[35,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[36,2]] },
    // 23
    { hint: "Suppose A7 is a white cell.\nThen C7 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[38,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 26
    { hint: "Suppose C7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 27
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 28
    { hint: "Suppose F7 is a white cell.\nThen G6 is a shaded cell, since a snake end needs a shaded neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
