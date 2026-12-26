// Yin-Yang, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDAyMDAwMDAyMjAwMDExMTAyMDAxMDAwMDAwMDAxMDEwMDAwMDAwMTAxMDAwMTEwMTAwMjEyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[20,1]] },
    // 2
    { hint: "Suppose A7 is a white circle.\nNow B3 and A8 can no longer connect. So A7 is a black circle.",
      set: [[48,1]] },
    // 3
    { hint: "Suppose C8 is a black circle.\nNow G1 and B8 can no longer connect. So C8 is a white circle.",
      set: [[58,2]] },
    // 4
    { hint: "Suppose D8 is a black circle.\nNow G1 and B8 can no longer connect. So D8 is a white circle.",
      set: [[59,2]] },
    // 5
    { hint: "Suppose E8 is a black circle.\nNow G1 and B8 can no longer connect. So E8 is a white circle.",
      set: [[60,2]] },
    // 6
    { hint: "Suppose F8 is a black circle.\nNow G1 and B8 can no longer connect. So F8 is a white circle.",
      set: [[61,2]] },
    // 7
    { hint: "Suppose E1 is a white circle.\nThen F1 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow F1 and B3 can no longer connect. So E1 is a black circle.",
      set: [[4,1]] },
    // 8
    { hint: "Suppose D1 is a white circle.\nNow E1 and B3 can no longer connect. So D1 is a black circle.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose C2 is a black circle.\nThen B2 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and B2 can no longer connect. So C2 is a white circle.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose D2 is a black circle.\nNow G1 and C2 can no longer connect. So D2 is a white circle.",
      set: [[11,2]] },
    // 11
    { hint: "Suppose B1 is a white circle.\nNow D1 and B3 can no longer connect. So B1 is a black circle.",
      set: [[1,1]] },
    // 12
    { hint: "Suppose C1 is a white circle.\nNow B1 and D1 can no longer connect. So C1 is a black circle.",
      set: [[2,1]] },
    // 13
    { hint: "Suppose C4 is a black circle.\nThen B4 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and B4 can no longer connect. So C4 is a white circle.",
      set: [[26,2]] },
    // 14
    { hint: "Suppose D4 is a black circle.\nNow G1 and C4 can no longer connect. So D4 is a white circle.",
      set: [[27,2]] },
    // 15
    { hint: "Suppose E4 is a black circle.\nNow G1 and C4 can no longer connect. So E4 is a white circle.",
      set: [[28,2]] },
    // 16
    { hint: "Suppose C5 is a black circle.\nThen C6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and C6 can no longer connect. So C5 is a white circle.",
      set: [[34,2]] },
    // 17
    { hint: "Suppose E5 is a black circle.\nThen E6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and E6 can no longer connect. So E5 is a white circle.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose B6 is a black circle.\nThen A6 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and A6 can no longer connect. So B6 is a white circle.",
      set: [[41,2]] },
    // 19
    { hint: "Suppose A5 is a white circle.\nNow B1 and D5 can no longer connect. So A5 is a black circle.",
      set: [[32,1]] },
    // 20
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[25,2]] },
    // 21
    { hint: "Suppose A3 is a white circle.\nNow B1 and A4 can no longer connect. So A3 is a black circle.",
      set: [[16,1]] },
    // 22
    { hint: "Suppose A6 is a white circle.\nNow B1 and D5 can no longer connect. So A6 is a black circle.",
      set: [[40,1]] },
    // 23
    { hint: "Suppose C6 is a black circle.\nNow G1 and B6 can no longer connect. So C6 is a white circle.",
      set: [[42,2]] },
    // 24
    { hint: "Suppose D7 is a white circle.\nNow B1 and D5 can no longer connect. So D7 is a black circle.",
      set: [[51,1]] },
    // 25
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[44,2]] },
    // 26
    { hint: "Suppose F7 is a white circle.\nNow B1 and F6 can no longer connect. So F7 is a black circle.",
      set: [[53,1]] },
    // 27
    { hint: "Suppose G8 is a black circle.\nNow G1 and B8 can no longer connect. So G8 is a white circle.",
      set: [[62,2]] },
    // 28
    { hint: "Suppose H8 is a black circle.\nNow B1 and H8 can no longer connect. So H8 is a white circle.",
      set: [[63,2]] },
    // 29
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[54,1]] },
    // 30
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[46,2]] },
    // 31
    { hint: "Suppose H6 is a black circle.\nNow G1 and H7 can no longer connect. So H6 is a white circle.",
      set: [[47,2]] },
    // 32
    { hint: "Suppose B2 is a black circle.\nThen A2 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow G1 and A2 can no longer connect. So B2 is a white circle.",
      set: [[9,2]] },
    // 33
    { hint: "Suppose A1 is a white circle.\nNow B1 and A3 can no longer connect. So A1 is a black circle.",
      set: [[0,1]] },
    // 34
    { hint: "Suppose A2 is a white circle.\nNow A1 and A3 can no longer connect. So A2 is a black circle.",
      set: [[8,1]] },
    // 35
    { hint: "Suppose F5 is a white circle.\nThen F4 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and F4 can no longer connect. So F5 is a black circle.",
      set: [[37,1]] },
    // 36
    { hint: "Suppose F4 is a black circle.\nNow G1 and B4 can no longer connect. So F4 is a white circle.",
      set: [[29,2]] },
    // 37
    { hint: "Suppose G5 is a white circle.\nThen H5 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and H5 can no longer connect. So G5 is a black circle.",
      set: [[38,1]] },
    // 38
    { hint: "Suppose H4 is a black circle.\nNow G1 and G6 can no longer connect. So H4 is a white circle.",
      set: [[31,2]] },
    // 39
    { hint: "Suppose H5 is a black circle.\nNow G1 and G6 can no longer connect. So H5 is a white circle.",
      set: [[39,2]] },
    // 40
    { hint: "Suppose G3 is a white circle.\nThen G2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and G2 can no longer connect. So G3 is a black circle.",
      set: [[22,1]] },
    // 41
    { hint: "Suppose G4 is a white circle.\nNow A1 and G3 can no longer connect. So G4 is a black circle.",
      set: [[30,1]] },
    // 42
    { hint: "Suppose H2 is a black circle.\nNow G1 and H4 can no longer connect. So H2 is a white circle.",
      set: [[15,2]] },
    // 43
    { hint: "Suppose H1 is a black circle.\nNow A1 and H1 can no longer connect. So H1 is a white circle.",
      set: [[7,2]] },
    // 44
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
