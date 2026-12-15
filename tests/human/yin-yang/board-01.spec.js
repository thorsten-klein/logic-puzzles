// Yin-Yang, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAyMDAwMDAwMDAxMTAwMDAwMjEyMDIwIn19',
  steps: [
    // 1
    { hint: "Suppose A4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a black circle.",
      set: [[15,1]] },
    // 2
    { hint: "Suppose E5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white circle.",
      set: [[24,2]] },
    // 3
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[18,1]] },
    // 4
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[17,2]] },
    // 5
    { hint: "Suppose C5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white circle.",
      set: [[22,2]] },
    // 6
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[16,1]] },
    // 7
    { hint: "Suppose E2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white circle.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose E1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white circle.",
      set: [[4,2]] },
    // 9
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[8,1]] },
    // 10
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose C1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white circle.",
      set: [[2,2]] },
    // 12
    { hint: "Suppose B3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a black circle.",
      set: [[11,1]] },
    // 13
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose A2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white circle.",
      set: [[5,2]] },
    // 15
    { hint: "Suppose E3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white circle.",
      set: [[14,2]] },
    // 16
    { hint: "Suppose B2 is a white circle.\nThen B1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a black circle.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
