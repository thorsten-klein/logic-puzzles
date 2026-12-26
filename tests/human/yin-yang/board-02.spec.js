// Yin-Yang, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yin-yang', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWluLXlhbmciLCJkIjp7InIiOjYsImMiOjYsImciOiIxMDAwMjAwMDAwMDAxMTAyMjIwMDIwMDAwMDAwMTAxMjAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A5 is a white circle.\nNow A1 and A6 can no longer connect. So A5 is a black circle.",
      set: [[24,1]] },
    // 2
    { hint: "Suppose B5 is a white circle.\nNow A1 and E5 can no longer connect. So B5 is a black circle.",
      set: [[25,1]] },
    // 3
    { hint: "Suppose C5 is a white circle.\nNow A1 and E5 can no longer connect. So C5 is a black circle.",
      set: [[26,1]] },
    // 4
    { hint: "Suppose C6 is a black circle.\nNow E1 and B6 can no longer connect. So C6 is a white circle.",
      set: [[32,2]] },
    // 5
    { hint: "Suppose D5 is a white circle.\nNow A1 and E5 can no longer connect. So D5 is a black circle.",
      set: [[27,1]] },
    // 6
    { hint: "Suppose F4 is a black circle.\nNow E1 and B6 can no longer connect. So F4 is a white circle.",
      set: [[23,2]] },
    // 7
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[22,1]] },
    // 8
    { hint: "A 2×2 block may not be all black. This cell must be white.",
      set: [[21,2]] },
    // 9
    { hint: "A 2×2 block may not be all white. This cell must be black.",
      set: [[14,1]] },
    // 10
    { hint: "Suppose F5 is a black circle.\nNow E1 and B6 can no longer connect. So F5 is a white circle.",
      set: [[29,2]] },
    // 11
    { hint: "Suppose D6 is a black circle.\nNow E1 and B6 can no longer connect. So D6 is a white circle.",
      set: [[33,2]] },
    // 12
    { hint: "Suppose E6 is a black circle.\nNow E1 and B6 can no longer connect. So E6 is a white circle.",
      set: [[34,2]] },
    // 13
    { hint: "Suppose F6 is a black circle.\nNow A1 and F6 can no longer connect. So F6 is a white circle.",
      set: [[35,2]] },
    // 14
    { hint: "Suppose B2 is a black circle.\nThen A2 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow E1 and A2 can no longer connect. So B2 is a white circle.",
      set: [[7,2]] },
    // 15
    { hint: "Suppose D2 is a white circle.\nThen E2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and E2 can no longer connect. So D2 is a black circle.",
      set: [[9,1]] },
    // 16
    { hint: "Suppose C1 is a black circle.\nNow E1 and B2 can no longer connect. So C1 is a white circle.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose D1 is a black circle.\nNow C1 and E1 can no longer connect. So D1 is a white circle.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose A2 is a white circle.\nNow A1 and D2 can no longer connect. So A2 is a black circle.",
      set: [[6,1]] },
    // 19
    { hint: "Suppose C2 is a white circle.\nNow A1 and D2 can no longer connect. So C2 is a black circle.",
      set: [[8,1]] },
    // 20
    { hint: "Suppose B1 is a black circle.\nNow C1 and B2 can no longer connect. So B1 is a white circle.",
      set: [[1,2]] },
    // 21
    { hint: "Suppose E2 is a white circle.\nThen F2 is a black circle, since a 2×2 block may not be all white. This cell must be black.\nNow A1 and F2 can no longer connect. So E2 is a black circle.",
      set: [[10,1]] },
    // 22
    { hint: "Suppose F1 is a black circle.\nNow B1 and D3 can no longer connect. So F1 is a white circle.",
      set: [[5,2]] },
    // 23
    { hint: "Suppose F2 is a black circle.\nNow B1 and D3 can no longer connect. So F2 is a white circle.",
      set: [[11,2]] },
    // 24
    { hint: "Suppose B4 is a black circle.\nThen A4 is a white circle, since a 2×2 block may not be all black. This cell must be white.\nNow B1 and A4 can no longer connect. So B4 is a white circle.",
      set: [[19,2]] },
    // 25
    { hint: "Suppose A4 is a white circle.\nNow A1 and E4 can no longer connect. So A4 is a black circle.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
