// Yin-Yang, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjEwMDEwMDAwMDEyMDAwMDAyMDIwMDAyMDAyMDAwMjAwMDIyMDAwMDAwMDEwMDIyMDEwMDAwMDIwMTAyMjAwMjAyMDAwMDAwMDIwMjIwMjAwMDAyMDIwMDAwMDAwMjAyMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[65,1]] },
    // 2
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[85,1]] },
    // 3
    { hint: "Suppose B1 is a white circle.\nNow A1 and D1 can no longer connect. So B1 is a black circle.",
      set: [[1,1]] },
    // 4
    { hint: "Suppose F1 is a white circle.\nNow A1 and J1 can no longer connect. So F1 is a black circle.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose G1 is a white circle.\nNow A1 and J1 can no longer connect. So G1 is a black circle.",
      set: [[6,1]] },
    // 6
    { hint: "Suppose H1 is a white circle.\nNow A1 and J1 can no longer connect. So H1 is a black circle.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose I1 is a white circle.\nNow A1 and J1 can no longer connect. So I1 is a black circle.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose B2 is a white circle.\nNow A1 and C5 can no longer connect. So B2 is a black circle.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose H2 is a white circle.\nNow A1 and I5 can no longer connect. So H2 is a black circle.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose A3 is a black circle.\nNow A2 and G2 can no longer connect. So A3 is a white circle.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose B3 is a white circle.\nNow A1 and C5 can no longer connect. So B3 is a black circle.",
      set: [[21,1]] },
    // 12
    { hint: "Suppose H3 is a white circle.\nNow A1 and I5 can no longer connect. So H3 is a black circle.",
      set: [[27,1]] },
    // 13
    { hint: "Suppose A4 is a black circle.\nNow A2 and G2 can no longer connect. So A4 is a white circle.",
      set: [[30,2]] },
    // 14
    { hint: "Suppose B4 is a white circle.\nNow A1 and C5 can no longer connect. So B4 is a black circle.",
      set: [[31,1]] },
    // 15
    { hint: "Suppose A5 is a black circle.\nNow A2 and G2 can no longer connect. So A5 is a white circle.",
      set: [[40,2]] },
    // 16
    { hint: "Suppose H5 is a white circle.\nNow A1 and G6 can no longer connect. So H5 is a black circle.",
      set: [[47,1]] },
    // 17
    { hint: "Suppose H6 is a white circle.\nNow A1 and G6 can no longer connect. So H6 is a black circle.",
      set: [[57,1]] },
    // 18
    { hint: "Suppose C2 is a black circle.\nThen C1 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow C1 and A2 can no longer connect. So C2 is a white circle.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose C1 is a white circle.\nNow A1 and D1 can no longer connect. So C1 is a black circle.",
      set: [[2,1]] },
    // 20
    { hint: "Suppose G4 is a white circle.\nThen F4 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and F4 can no longer connect. So G4 is a black circle.",
      set: [[36,1]] },
    // 21
    { hint: "Suppose J4 is a black circle.\nNow A2 and I2 can no longer connect. So J4 is a white circle.",
      set: [[39,2]] },
    // 22
    { hint: "Suppose J5 is a black circle.\nNow A2 and I2 can no longer connect. So J5 is a white circle.",
      set: [[49,2]] },
    // 23
    { hint: "Suppose I4 is a black circle.\nThen H4 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow A2 and H4 can no longer connect. So I4 is a white circle.",
      set: [[38,2]] },
    // 24
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[28,1]] },
    // 25
    { hint: "Suppose J2 is a black circle.\nNow A2 and I2 can no longer connect. So J2 is a white circle.",
      set: [[19,2]] },
    // 26
    { hint: "Suppose H4 is a white circle.\nNow A1 and H5 can no longer connect. So H4 is a black circle.",
      set: [[37,1]] },
    // 27
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[26,2]] },
    // 28
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[15,1]] },
    // 29
    { hint: "Suppose E2 is a black circle.\nThen E1 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow E1 and A2 can no longer connect. So E2 is a white circle.",
      set: [[14,2]] },
    // 30
    { hint: "Suppose E1 is a white circle.\nNow A1 and F1 can no longer connect. So E1 is a black circle.",
      set: [[4,1]] },
    // 31
    { hint: "Suppose D2 is a white circle.\nThen D3 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and D3 can no longer connect. So D2 is a black circle.",
      set: [[13,1]] },
    // 32
    { hint: "Suppose E3 is a black circle.\nNow A2 and E2 can no longer connect. So E3 is a white circle.",
      set: [[24,2]] },
    // 33
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[23,1]] },
    // 34
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[35,1]] },
    // 35
    { hint: "Suppose C4 is a black circle.\nNow A2 and C2 can no longer connect. So C4 is a white circle.",
      set: [[32,2]] },
    // 36
    { hint: "Suppose B5 is a white circle.\nNow A1 and C5 can no longer connect. So B5 is a black circle.",
      set: [[41,1]] },
    // 37
    { hint: "Suppose A6 is a black circle.\nNow A2 and C2 can no longer connect. So A6 is a white circle.",
      set: [[50,2]] },
    // 38
    { hint: "Suppose D5 is a white circle.\nThen E5 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and E5 can no longer connect. So D5 is a black circle.",
      set: [[43,1]] },
    // 39
    { hint: "Suppose E5 is a black circle.\nNow A2 and C2 can no longer connect. So E5 is a white circle.",
      set: [[44,2]] },
    // 40
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[55,1]] },
    // 41
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[66,2]] },
    // 42
    { hint: "Suppose H7 is a white circle.\nNow A1 and F9 can no longer connect. So H7 is a black circle.",
      set: [[67,1]] },
    // 43
    { hint: "Suppose I7 is a white circle.\nNow A1 and F9 can no longer connect. So I7 is a black circle.",
      set: [[68,1]] },
    // 44
    { hint: "Suppose J7 is a black circle.\nNow A2 and I2 can no longer connect. So J7 is a white circle.",
      set: [[69,2]] },
    // 45
    { hint: "Suppose G8 is a black circle.\nNow A2 and G7 can no longer connect. So G8 is a white circle.",
      set: [[76,2]] },
    // 46
    { hint: "Suppose I8 is a white circle.\nNow A1 and F9 can no longer connect. So I8 is a black circle.",
      set: [[78,1]] },
    // 47
    { hint: "Suppose J8 is a black circle.\nNow A2 and I2 can no longer connect. So J8 is a white circle.",
      set: [[79,2]] },
    // 48
    { hint: "Suppose I9 is a white circle.\nNow A1 and F9 can no longer connect. So I9 is a black circle.",
      set: [[88,1]] },
    // 49
    { hint: "Suppose J9 is a black circle.\nNow A2 and I2 can no longer connect. So J9 is a white circle.",
      set: [[89,2]] },
    // 50
    { hint: "Suppose H10 is a black circle.\nNow A2 and I2 can no longer connect. So H10 is a white circle.",
      set: [[97,2]] },
    // 51
    { hint: "Suppose G9 is a white circle.\nNow A1 and F9 can no longer connect. So G9 is a black circle.",
      set: [[86,1]] },
    // 52
    { hint: "Suppose H9 is a white circle.\nNow A1 and F9 can no longer connect. So H9 is a black circle.",
      set: [[87,1]] },
    // 53
    { hint: "Suppose F10 is a black circle.\nNow A2 and I2 can no longer connect. So F10 is a white circle.",
      set: [[95,2]] },
    // 54
    { hint: "Suppose G10 is a black circle.\nNow A2 and I2 can no longer connect. So G10 is a white circle.",
      set: [[96,2]] },
    // 55
    { hint: "Suppose I10 is a black circle.\nNow A2 and I2 can no longer connect. So I10 is a white circle.",
      set: [[98,2]] },
    // 56
    { hint: "Suppose J10 is a black circle.\nNow A1 and J10 can no longer connect. So J10 is a white circle.",
      set: [[99,2]] },
    // 57
    { hint: "Suppose D6 is a white circle.\nThen D7 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and D7 can no longer connect. So D6 is a black circle.",
      set: [[53,1]] },
    // 58
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[52,2]] },
    // 59
    { hint: "Suppose B6 is a white circle.\nThen B7 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and B7 can no longer connect. So B6 is a black circle.",
      set: [[51,1]] },
    // 60
    { hint: "Suppose A7 is a black circle.\nNow A2 and C2 can no longer connect. So A7 is a white circle.",
      set: [[60,2]] },
    // 61
    { hint: "Suppose B7 is a white circle.\nThen B8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and B8 can no longer connect. So B7 is a black circle.",
      set: [[61,1]] },
    // 62
    { hint: "Suppose A8 is a black circle.\nNow A2 and C2 can no longer connect. So A8 is a white circle.",
      set: [[70,2]] },
    // 63
    { hint: "Suppose D7 is a white circle.\nThen D8 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and D8 can no longer connect. So D7 is a black circle.",
      set: [[63,1]] },
    // 64
    { hint: "Suppose B8 is a white circle.\nThen B9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and B9 can no longer connect. So B8 is a black circle.",
      set: [[71,1]] },
    // 65
    { hint: "Suppose A9 is a black circle.\nNow A2 and C2 can no longer connect. So A9 is a white circle.",
      set: [[80,2]] },
    // 66
    { hint: "Suppose D8 is a white circle.\nThen D9 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and D9 can no longer connect. So D8 is a black circle.",
      set: [[73,1]] },
    // 67
    { hint: "Suppose B9 is a white circle.\nThen B10 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and B10 can no longer connect. So B9 is a black circle.",
      set: [[81,1]] },
    // 68
    { hint: "Suppose A10 is a black circle.\nNow A2 and C2 can no longer connect. So A10 is a white circle.",
      set: [[90,2]] },
    // 69
    { hint: "Suppose B10 is a black circle.\nNow A2 and C2 can no longer connect. So B10 is a white circle.",
      set: [[91,2]] },
    // 70
    { hint: "Suppose D9 is a white circle.\nThen D10 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and D10 can no longer connect. So D9 is a black circle.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
