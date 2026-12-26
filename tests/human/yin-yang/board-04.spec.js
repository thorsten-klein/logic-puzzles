// Yin-Yang, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjksImMiOjksImciOiIxMDAwMDAwMDAwMTAwMTAwMDIwMDAwMjIwMjAxMTEwMDEyMDAwMDAwMTAwMDAwMDEwMTAwMDAwMTAxMDAyMjAxMDAwMDAwMDIwMDEyMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose B3 is a black circle.\nThen A3 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow I2 and A3 can no longer connect. So B3 is a white circle.",
      set: [[19,2]] },
    // 2
    { hint: "Suppose C3 is a black circle.\nNow I2 and B3 can no longer connect. So C3 is a white circle.",
      set: [[20,2]] },
    // 3
    { hint: "Suppose B5 is a black circle.\nThen A5 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow I2 and A5 can no longer connect. So B5 is a white circle.",
      set: [[37,2]] },
    // 4
    { hint: "Suppose D4 is a black circle.\nNow I2 and B5 can no longer connect. So D4 is a white circle.",
      set: [[30,2]] },
    // 5
    { hint: "Suppose A2 is a white circle.\nNow A1 and A4 can no longer connect. So A2 is a black circle.",
      set: [[9,1]] },
    // 6
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose C1 is a black circle.\nNow B1 and I2 can no longer connect. So C1 is a white circle.",
      set: [[2,2]] },
    // 8
    { hint: "Suppose C2 is a white circle.\nNow A1 and E2 can no longer connect. So C2 is a black circle.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose D1 is a black circle.\nNow B1 and I2 can no longer connect. So D1 is a white circle.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose D2 is a white circle.\nNow A1 and E2 can no longer connect. So D2 is a black circle.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose E1 is a black circle.\nNow B1 and I2 can no longer connect. So E1 is a white circle.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose F1 is a black circle.\nNow B1 and I2 can no longer connect. So F1 is a white circle.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose A3 is a white circle.\nNow A1 and A4 can no longer connect. So A3 is a black circle.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose D3 is a black circle.\nNow B1 and B3 can no longer connect. So D3 is a white circle.",
      set: [[21,2]] },
    // 15
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[31,1]] },
    // 16
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[41,2]] },
    // 17
    { hint: "Suppose C5 is a black circle.\nNow B1 and B5 can no longer connect. So C5 is a white circle.",
      set: [[38,2]] },
    // 18
    { hint: "Suppose A5 is a white circle.\nNow A1 and E4 can no longer connect. So A5 is a black circle.",
      set: [[36,1]] },
    // 19
    { hint: "Suppose D5 is a black circle.\nNow B1 and B5 can no longer connect. So D5 is a white circle.",
      set: [[39,2]] },
    // 20
    { hint: "Suppose A6 is a white circle.\nNow A1 and E4 can no longer connect. So A6 is a black circle.",
      set: [[45,1]] },
    // 21
    { hint: "Suppose A7 is a white circle.\nNow B1 and A7 can no longer connect. So A7 is a black circle.",
      set: [[54,1]] },
    // 22
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[46,2]] },
    // 23
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[64,2]] },
    // 24
    { hint: "Suppose C8 is a black circle.\nNow B1 and B8 can no longer connect. So C8 is a white circle.",
      set: [[65,2]] },
    // 25
    { hint: "Suppose C7 is a white circle.\nNow A1 and E4 can no longer connect. So C7 is a black circle.",
      set: [[56,1]] },
    // 26
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[48,2]] },
    // 27
    { hint: "Suppose D8 is a black circle.\nNow B1 and B8 can no longer connect. So D8 is a white circle.",
      set: [[66,2]] },
    // 28
    { hint: "Suppose E7 is a white circle.\nNow A1 and E4 can no longer connect. So E7 is a black circle.",
      set: [[58,1]] },
    // 29
    { hint: "Suppose A9 is a white circle.\nNow A1 and C9 can no longer connect. So A9 is a black circle.",
      set: [[72,1]] },
    // 30
    { hint: "Suppose B9 is a white circle.\nNow A1 and C9 can no longer connect. So B9 is a black circle.",
      set: [[73,1]] },
    // 31
    { hint: "Suppose G6 is a white circle.\nThen H6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and H6 can no longer connect. So G6 is a black circle.",
      set: [[51,1]] },
    // 32
    { hint: "Suppose F6 is a white circle.\nNow A1 and G6 can no longer connect. So F6 is a black circle.",
      set: [[50,1]] },
    // 33
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[59,2]] },
    // 34
    { hint: "Suppose G5 is a black circle.\nNow B1 and F5 can no longer connect. So G5 is a white circle.",
      set: [[42,2]] },
    // 35
    { hint: "Suppose E8 is a white circle.\nThen E9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and E9 can no longer connect. So E8 is a black circle.",
      set: [[67,1]] },
    // 36
    { hint: "Suppose E9 is a black circle.\nNow B1 and B8 can no longer connect. So E9 is a white circle.",
      set: [[76,2]] },
    // 37
    { hint: "Suppose F9 is a black circle.\nNow B1 and B8 can no longer connect. So F9 is a white circle.",
      set: [[77,2]] },
    // 38
    { hint: "Suppose F8 is a white circle.\nThen G8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and G8 can no longer connect. So F8 is a black circle.",
      set: [[68,1]] },
    // 39
    { hint: "Suppose G9 is a black circle.\nNow B1 and B8 can no longer connect. So G9 is a white circle.",
      set: [[78,2]] },
    // 40
    { hint: "Suppose G8 is a white circle.\nThen H8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and H8 can no longer connect. So G8 is a black circle.",
      set: [[69,1]] },
    // 41
    { hint: "Suppose H9 is a black circle.\nNow B1 and B8 can no longer connect. So H9 is a white circle.",
      set: [[79,2]] },
    // 42
    { hint: "Suppose I9 is a black circle.\nNow A1 and I9 can no longer connect. So I9 is a white circle.",
      set: [[80,2]] },
    // 43
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[70,1]] },
    // 44
    { hint: "Suppose I7 is a black circle.\nNow B1 and B8 can no longer connect. So I7 is a white circle.",
      set: [[62,2]] },
    // 45
    { hint: "Suppose H6 is a white circle.\nThen I6 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and I6 can no longer connect. So H6 is a black circle.",
      set: [[52,1]] },
    // 46
    { hint: "Suppose I5 is a black circle.\nNow B1 and F7 can no longer connect. So I5 is a white circle.",
      set: [[44,2]] },
    // 47
    { hint: "Suppose I6 is a black circle.\nNow B1 and F7 can no longer connect. So I6 is a white circle.",
      set: [[53,2]] },
    // 48
    { hint: "Suppose H5 is a white circle.\nThen H4 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and H4 can no longer connect. So H5 is a black circle.",
      set: [[43,1]] },
    // 49
    { hint: "Suppose I4 is a black circle.\nNow B1 and I5 can no longer connect. So I4 is a white circle.",
      set: [[35,2]] },
    // 50
    { hint: "Suppose I3 is a black circle.\nNow A1 and I3 can no longer connect. So I3 is a white circle.",
      set: [[26,2]] },
    // 51
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[16,1]] },
    // 52
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[34,1]] },
    // 53
    { hint: "Suppose F2 is a white circle.\nNow A1 and H2 can no longer connect. So F2 is a black circle.",
      set: [[14,1]] },
    // 54
    { hint: "Suppose G1 is a black circle.\nNow B1 and I2 can no longer connect. So G1 is a white circle.",
      set: [[6,2]] },
    // 55
    { hint: "Suppose G2 is a white circle.\nNow A1 and H2 can no longer connect. So G2 is a black circle.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
