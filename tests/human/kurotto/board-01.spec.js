// Kurotto, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4wNDAzLi4uLi4uMDEuLi4uLi4wNS4uLi4uLjA0Li4uLi4uMDMuLi4uLi4wMi4uIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 5
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
