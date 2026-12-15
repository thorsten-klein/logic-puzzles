// Makaro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('makaro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFrYXJvIiwiZCI6eyJuIjo2LCJnIjoiMDMwMzAzMDMwODA4MDkwMDAwMDIwMjAyMDkwNS4uLi4wNzA3MDUwNTA3MDcwNzAxMDUwNC4uMGEuLjAxMGIwNDA2MDYwMTAxIiwiYSI6Ii4uLi4uLi4uLi4uLi4uMjMuLi4uLi4uLi4uNC40Li4uLi4uLiIsInYiOiI0MDAwMDEwMDAwMDAwNDAwNTMwMjAyMDAwMDAwMDAwMDAwNDIifX0',
  steps: [
    // 1
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[1,3]] },
    // 2
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[2,2]] },
    // 3
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[3,1]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[6,1]] },
    // 6
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[7,2]] },
    // 7
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[8,1]] },
    // 8
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[9,3]] },
    // 9
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[10,1]] },
    // 10
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[11,2]] },
    // 11
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[12,2]] },
    // 12
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[18,1]] },
    // 13
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[20,1]] },
    // 14
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[22,4]] },
    // 15
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[23,1]] },
    // 16
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[24,3]] },
    // 17
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[25,1]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[27,1]] },
    // 19
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[29,3]] },
    // 20
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[30,1]] },
    // 21
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[31,2]] },
    // 22
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[32,1]] },
    // 23
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[33,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
