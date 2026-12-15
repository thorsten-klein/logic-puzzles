// Yin-Yang, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjEwMDAwMDAwMDEwMTIwMDAwMjIwMDAwMjIwMDAwMjAxMDAxMTAyMDAyMDAwMDIxMjAwMDAyMjAwMDIwMDAwMDIyMTAwMDAwMDAwMTAxMjAwMDAyMDAwMDIwMDAwMjAyMDIyMDAifX0',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[62,1]] },
    // 2
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[54,1]] },
    // 3
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[86,1]] },
    // 4
    { hint: "Suppose G1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a black circle.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose H1 is a white circle.\nThen I1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a black circle.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose I1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a black circle.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose D9 is a white circle.\nThen D10 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D9 must be a black circle.",
      set: [[83,1]] },
    // 8
    { hint: "Suppose F9 is a black circle.\nThen F8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F9 must be a white circle.",
      set: [[85,2]] },
    // 9
    { hint: "Suppose F10 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F10 must be a white circle.",
      set: [[95,2]] },
    // 10
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[84,1]] },
    // 11
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[73,2]] },
    // 12
    { hint: "Suppose B5 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a black circle.",
      set: [[41,1]] },
    // 13
    { hint: "Suppose B6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a black circle.",
      set: [[51,1]] },
    // 14
    { hint: "Suppose F8 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a black circle.",
      set: [[75,1]] },
    // 15
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[66,2]] },
    // 16
    { hint: "Suppose F6 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a black circle.",
      set: [[55,1]] },
    // 17
    { hint: "Suppose D5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white circle.",
      set: [[43,2]] },
    // 18
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[42,1]] },
    // 19
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[32,2]] },
    // 20
    { hint: "Suppose B1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a black circle.",
      set: [[1,1]] },
    // 21
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[10,2]] },
    // 22
    { hint: "Suppose C1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a black circle.",
      set: [[2,1]] },
    // 23
    { hint: "Suppose D1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a black circle.",
      set: [[3,1]] },
    // 24
    { hint: "Suppose A3 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white circle.",
      set: [[20,2]] },
    // 25
    { hint: "Suppose B3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a black circle.",
      set: [[21,1]] },
    // 26
    { hint: "Suppose A4 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white circle.",
      set: [[30,2]] },
    // 27
    { hint: "Suppose E5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white circle.",
      set: [[44,2]] },
    // 28
    { hint: "Suppose G4 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a black circle.",
      set: [[36,1]] },
    // 29
    { hint: "Suppose A6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white circle.",
      set: [[50,2]] },
    // 30
    { hint: "Suppose A7 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white circle.",
      set: [[60,2]] },
    // 31
    { hint: "Suppose B7 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a black circle.",
      set: [[61,1]] },
    // 32
    { hint: "Suppose A8 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white circle.",
      set: [[70,2]] },
    // 33
    { hint: "Suppose H3 is a white circle.\nThen I3 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H3 must be a black circle.",
      set: [[27,1]] },
    // 34
    { hint: "Suppose G3 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a black circle.",
      set: [[26,1]] },
    // 35
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[25,2]] },
    // 36
    { hint: "Suppose G2 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a black circle.",
      set: [[16,1]] },
    // 37
    { hint: "Suppose D4 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white circle.",
      set: [[33,2]] },
    // 38
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[22,1]] },
    // 39
    { hint: "Suppose D2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white circle.",
      set: [[13,2]] },
    // 40
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[14,1]] },
    // 41
    { hint: "Suppose E1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a black circle.",
      set: [[4,1]] },
    // 42
    { hint: "Suppose D10 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D10 must be a white circle.",
      set: [[93,2]] },
    // 43
    { hint: "Suppose F2 is a black circle.\nThen F1 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white circle.",
      set: [[15,2]] },
    // 44
    { hint: "Suppose F1 is a white circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a black circle.",
      set: [[5,1]] },
    // 45
    { hint: "Suppose I4 is a white circle.\nThen I5 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a black circle.",
      set: [[38,1]] },
    // 46
    { hint: "Suppose J4 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J4 must be a white circle.",
      set: [[39,2]] },
    // 47
    { hint: "Suppose J5 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J5 must be a white circle.",
      set: [[49,2]] },
    // 48
    { hint: "Suppose I3 is a white circle.\nThen J2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a black circle.",
      set: [[28,1]] },
    // 49
    { hint: "Suppose J2 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J2 must be a white circle.",
      set: [[19,2]] },
    // 50
    { hint: "Suppose I5 is a white circle.\nThen I6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be a black circle.",
      set: [[48,1]] },
    // 51
    { hint: "Suppose J6 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J6 must be a white circle.",
      set: [[59,2]] },
    // 52
    { hint: "Suppose G6 is a white circle.\nThen H7 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a black circle.",
      set: [[56,1]] },
    // 53
    { hint: "Suppose H7 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a white circle.",
      set: [[67,2]] },
    // 54
    { hint: "Suppose I6 is a white circle.\nThen I7 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be a black circle.",
      set: [[58,1]] },
    // 55
    { hint: "Suppose J7 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J7 must be a white circle.",
      set: [[69,2]] },
    // 56
    { hint: "Suppose I7 is a white circle.\nThen I8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I7 must be a black circle.",
      set: [[68,1]] },
    // 57
    { hint: "Suppose J8 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J8 must be a white circle.",
      set: [[79,2]] },
    // 58
    { hint: "Suppose C8 is a black circle.\nThen B8 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a white circle.",
      set: [[72,2]] },
    // 59
    { hint: "Suppose B8 is a white circle.\nThen B9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a black circle.",
      set: [[71,1]] },
    // 60
    { hint: "Suppose A9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white circle.",
      set: [[80,2]] },
    // 61
    { hint: "Suppose I8 is a white circle.\nThen I9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a black circle.",
      set: [[78,1]] },
    // 62
    { hint: "Suppose J9 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J9 must be a white circle.",
      set: [[89,2]] },
    // 63
    { hint: "Suppose B9 is a white circle.\nThen B10 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a black circle.",
      set: [[81,1]] },
    // 64
    { hint: "Suppose A10 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A10 must be a white circle.",
      set: [[90,2]] },
    // 65
    { hint: "Suppose B10 is a black circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B10 must be a white circle.",
      set: [[91,2]] },
    // 66
    { hint: "Suppose I9 is a white circle.\nThen I10 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a black circle.",
      set: [[88,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
