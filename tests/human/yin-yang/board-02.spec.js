// Yin-Yang, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDIwMDAwMDAwMDIwMTAyMjAwMTIwMDIxMDAxMDAwMDAwMDEifX0',
  steps: [
    // 1
    { hint: "Suppose F3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white circle.",
      set: [[17,2]] },
    // 2
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[10,1]] },
    // 3
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[22,1]] },
    // 4
    { hint: "Suppose C2 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a black circle.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose D1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white circle.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose D2 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a black circle.",
      set: [[9,1]] },
    // 7
    { hint: "Suppose E1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white circle.",
      set: [[4,2]] },
    // 8
    { hint: "Suppose F1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white circle.",
      set: [[5,2]] },
    // 9
    { hint: "Suppose A3 is a black circle.\nThen A4 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white circle.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose B1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white circle.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose A2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white circle.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose A1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white circle.",
      set: [[0,2]] },
    // 13
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[7,1]] },
    // 14
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[14,2]] },
    // 15
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[21,1]] },
    // 16
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose D6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a black circle.",
      set: [[33,1]] },
    // 18
    { hint: "Suppose F5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white circle.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose E6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a black circle.",
      set: [[34,1]] },
    // 20
    { hint: "Suppose C5 is a black circle.\nThen C6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white circle.",
      set: [[26,2]] },
    // 21
    { hint: "Suppose B6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a black circle.",
      set: [[31,1]] },
    // 22
    { hint: "Suppose A6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a black circle.",
      set: [[30,1]] },
    // 23
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[25,2]] },
    // 24
    { hint: "Suppose A4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a black circle.",
      set: [[18,1]] },
    // 25
    { hint: "Suppose C6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a black circle.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
