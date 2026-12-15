// Yin-Yang, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjksImMiOjksImciOiIxMDAwMjAyMDAwMTAwMjAwMDAxMDAyMDAxMDIwMTAwMjAwMjAwMDAyMjEwMDAwMTAwMDAwMDAxMDIyMjIwMjIwMDAwMDIwMDAxMDIwMjAwMDAifX0',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[30,1]] },
    // 2
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[67,1]] },
    // 3
    { hint: "Suppose A2 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a black circle.",
      set: [[9,1]] },
    // 4
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[1,2]] },
    // 5
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[19,2]] },
    // 6
    { hint: "Suppose C1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white circle.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose C3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white circle.",
      set: [[20,2]] },
    // 8
    { hint: "Suppose A4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a black circle.",
      set: [[27,1]] },
    // 9
    { hint: "Suppose C4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a black circle.",
      set: [[29,1]] },
    // 10
    { hint: "Suppose B8 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a black circle.",
      set: [[64,1]] },
    // 11
    { hint: "Suppose A8 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a black circle.",
      set: [[63,1]] },
    // 12
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[55,2]] },
    // 13
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[73,2]] },
    // 14
    { hint: "Suppose A6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a black circle.",
      set: [[45,1]] },
    // 15
    { hint: "Suppose C2 is a white circle.\nThen D2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a black circle.",
      set: [[11,1]] },
    // 16
    { hint: "Suppose D1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white circle.",
      set: [[3,2]] },
    // 17
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[12,1]] },
    // 18
    { hint: "Suppose E3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white circle.",
      set: [[22,2]] },
    // 19
    { hint: "Suppose C5 is a black circle.\nThen B5 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white circle.",
      set: [[38,2]] },
    // 20
    { hint: "Suppose B5 is a black circle.\nThen A5 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white circle.",
      set: [[37,2]] },
    // 21
    { hint: "Suppose A5 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a black circle.",
      set: [[36,1]] },
    // 22
    { hint: "Suppose C6 is a white circle.\nThen D6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a black circle.",
      set: [[47,1]] },
    // 23
    { hint: "Suppose D6 is a white circle.\nThen E6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a black circle.",
      set: [[48,1]] },
    // 24
    { hint: "Suppose E6 is a white circle.\nThen F6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a black circle.",
      set: [[49,1]] },
    // 25
    { hint: "Suppose F6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a black circle.",
      set: [[50,1]] },
    // 26
    { hint: "Suppose G7 is a white circle.\nThen G8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a black circle.",
      set: [[60,1]] },
    // 27
    { hint: "Suppose G6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a black circle.",
      set: [[51,1]] },
    // 28
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[42,2]] },
    // 29
    { hint: "Suppose F4 is a white circle.\nThen F3 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a black circle.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose H6 is a white circle.\nThen I6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a black circle.",
      set: [[52,1]] },
    // 31
    { hint: "Suppose I5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be a white circle.",
      set: [[44,2]] },
    // 32
    { hint: "Suppose I4 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a white circle.",
      set: [[35,2]] },
    // 33
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[25,1]] },
    // 34
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[43,1]] },
    // 35
    { hint: "Suppose I2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I2 must be a white circle.",
      set: [[17,2]] },
    // 36
    { hint: "Suppose I6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be a white circle.",
      set: [[53,2]] },
    // 37
    { hint: "Suppose C8 is a white circle.\nThen D8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a black circle.",
      set: [[65,1]] },
    // 38
    { hint: "Suppose D8 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a black circle.",
      set: [[66,1]] },
    // 39
    { hint: "Suppose D9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D9 must be a white circle.",
      set: [[75,2]] },
    // 40
    { hint: "Suppose F9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F9 must be a white circle.",
      set: [[77,2]] },
    // 41
    { hint: "Suppose G8 is a white circle.\nThen G9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a black circle.",
      set: [[69,1]] },
    // 42
    { hint: "Suppose G9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G9 must be a white circle.",
      set: [[78,2]] },
    // 43
    { hint: "Suppose H9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H9 must be a white circle.",
      set: [[79,2]] },
    // 44
    { hint: "Suppose H8 is a white circle.\nThen I8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a black circle.",
      set: [[70,1]] },
    // 45
    { hint: "Suppose I8 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a white circle.",
      set: [[71,2]] },
    // 46
    { hint: "Suppose I9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a white circle.",
      set: [[80,2]] },
    // 47
    { hint: "Suppose G4 is a black circle.\nThen F3 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nThen F2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white circle.",
      set: [[33,2]] },
    // 48
    { hint: "Suppose F3 is a white circle.\nThen F2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a black circle.",
      set: [[23,1]] },
    // 49
    { hint: "Suppose F2 is a white circle.\nThen F1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a black circle.",
      set: [[14,1]] },
    // 50
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[15,2]] },
    // 51
    { hint: "Suppose F1 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white circle.",
      set: [[5,2]] },
    // 52
    { hint: "Suppose H2 is a white circle.\nThen H1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a black circle.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
