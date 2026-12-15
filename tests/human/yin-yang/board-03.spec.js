// Yin-Yang, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjgsImMiOjgsImciOiIxMDIwMjAwMDAwMDIwMDAwMDExMDExMDAwMjIxMDAxMDAwMjAwMjEwMDAwMDAwMDAwMTExMTEwMDEwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[33,1]] },
    // 2
    { hint: "Suppose D1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white circle.",
      set: [[3,2]] },
    // 3
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[10,1]] },
    // 4
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[12,1]] },
    // 5
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[9,2]] },
    // 6
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[13,2]] },
    // 7
    { hint: "Suppose A2 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a black circle.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose B1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white circle.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose F1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white circle.",
      set: [[5,2]] },
    // 10
    { hint: "Suppose A3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a black circle.",
      set: [[16,1]] },
    // 11
    { hint: "Suppose H3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H3 must be a white circle.",
      set: [[23,2]] },
    // 12
    { hint: "Suppose G6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white circle.",
      set: [[46,2]] },
    // 13
    { hint: "Suppose H6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white circle.",
      set: [[47,2]] },
    // 14
    { hint: "Suppose G2 is a white circle.\nThen G1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a black circle.",
      set: [[14,1]] },
    // 15
    { hint: "Suppose G1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white circle.",
      set: [[6,2]] },
    // 16
    { hint: "Suppose H1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white circle.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose H2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a white circle.",
      set: [[15,2]] },
    // 18
    { hint: "Suppose G3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a black circle.",
      set: [[22,1]] },
    // 19
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[29,2]] },
    // 20
    { hint: "Suppose H4 is a black circle.\nThen H5 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a white circle.",
      set: [[31,2]] },
    // 21
    { hint: "Suppose H5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white circle.",
      set: [[39,2]] },
    // 22
    { hint: "Suppose F6 is a black circle.\nThen E6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white circle.",
      set: [[45,2]] },
    // 23
    { hint: "Suppose F8 is a black circle.\nThen E8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white circle.",
      set: [[61,2]] },
    // 24
    { hint: "Suppose G8 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a white circle.",
      set: [[62,2]] },
    // 25
    { hint: "Suppose G7 is a white circle.\nThen H7 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a black circle.",
      set: [[54,1]] },
    // 26
    { hint: "Suppose H7 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a white circle.",
      set: [[55,2]] },
    // 27
    { hint: "Suppose H8 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a white circle.",
      set: [[63,2]] },
    // 28
    { hint: "Suppose E8 is a black circle.\nThen D8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a white circle.",
      set: [[60,2]] },
    // 29
    { hint: "Suppose D8 is a black circle.\nThen C8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white circle.",
      set: [[59,2]] },
    // 30
    { hint: "Suppose C8 is a black circle.\nThen B8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a white circle.",
      set: [[58,2]] },
    // 31
    { hint: "Suppose D6 is a black circle.\nThen C6 and E6 are white circles, since a 2×2 block may not be all black. This cell must be white.\nThen E5 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white circle.",
      set: [[43,2]] },
    // 32
    { hint: "Suppose E5 is a white circle.\nThen E4 and E6 are black circles, since a 2×2 block may not be all white. This cell must be black.\nThen D3 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a black circle.",
      set: [[36,1]] },
    // 33
    { hint: "Suppose E6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white circle.",
      set: [[44,2]] },
    // 34
    { hint: "Suppose D3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a black circle.",
      set: [[19,1]] },
    // 35
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[28,2]] },
    // 36
    { hint: "Suppose A4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a black circle.",
      set: [[24,1]] },
    // 37
    { hint: "Suppose A5 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a black circle.",
      set: [[32,1]] },
    // 38
    { hint: "Suppose C6 is a black circle.\nThen B6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white circle.",
      set: [[42,2]] },
    // 39
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[35,1]] },
    // 40
    { hint: "Suppose B6 is a black circle.\nThen A6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white circle.",
      set: [[41,2]] },
    // 41
    { hint: "Suppose A6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a black circle.",
      set: [[40,1]] },
    // 42
    { hint: "Suppose A7 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a black circle.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
