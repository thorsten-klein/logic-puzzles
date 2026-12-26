// Yin-Yang, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjUsImMiOjUsImciOiIxMDAwMDIwMDAwMDAyMDAwMDIyMDAyMDAwIn19',
  steps: [
    // 1
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose B1 is a white circle.\nNow A1 and D3 can no longer connect. So B1 is a black circle.",
      set: [[1,1]] },
    // 3
    { hint: "Suppose B3 is a white circle.\nThen B4 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and B4 can no longer connect. So B3 is a black circle.",
      set: [[11,1]] },
    // 4
    { hint: "Suppose B2 is a white circle.\nNow A1 and B3 can no longer connect. So B2 is a black circle.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose A3 is a black circle.\nNow A2 and C3 can no longer connect. So A3 is a white circle.",
      set: [[10,2]] },
    // 6
    { hint: "Suppose A4 is a black circle.\nNow A2 and C3 can no longer connect. So A4 is a white circle.",
      set: [[15,2]] },
    // 7
    { hint: "Suppose A5 is a black circle.\nNow A1 and A5 can no longer connect. So A5 is a white circle.",
      set: [[20,2]] },
    // 8
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[16,1]] },
    // 9
    { hint: "Suppose C5 is a black circle.\nNow A2 and C3 can no longer connect. So C5 is a white circle.",
      set: [[22,2]] },
    // 10
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[23,1]] },
    // 11
    { hint: "Suppose E3 is a white circle.\nNow A1 and D5 can no longer connect. So E3 is a black circle.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose E4 is a white circle.\nNow A1 and D5 can no longer connect. So E4 is a black circle.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose E5 is a white circle.\nNow A1 and D5 can no longer connect. So E5 is a black circle.",
      set: [[24,1]] },
    // 14
    { hint: "Suppose C2 is a black circle.\nThen C1 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow C1 and A2 can no longer connect. So C2 is a white circle.",
      set: [[7,2]] },
    // 15
    { hint: "Suppose C1 is a white circle.\nNow A1 and D3 can no longer connect. So C1 is a black circle.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose D1 is a white circle.\nNow A1 and D3 can no longer connect. So D1 is a black circle.",
      set: [[3,1]] },
    // 17
    { hint: "Suppose D2 is a black circle.\nThen E2 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow A2 and E2 can no longer connect. So D2 is a white circle.",
      set: [[8,2]] },
    // 18
    { hint: "Suppose E1 is a white circle.\nNow A1 and D3 can no longer connect. So E1 is a black circle.",
      set: [[4,1]] },
    // 19
    { hint: "Suppose E2 is a white circle.\nNow A1 and D3 can no longer connect. So E2 is a black circle.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
