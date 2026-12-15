// Makaro, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('makaro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWFrYXJvIiwiZCI6eyJuIjo5LCJnIjoiMGYwMTAxMGcwcTBhMGMuLjBtMGYwZjAxMGcwZzBhMGMwNDBtMDkwbjAwMDAwODBjMGMwNDBtMDkwOTAwMDAwODBpMGkwMzBlLi4wOTA3MGwwODBpMDMwMy4uLi4uLjA3Li4waDA2Li4wMy4uMGswazA3MGgwaDA2MHAwNTA1MGswazA3MGgwZDBkMGIwYjAyMHIuLjBqMGQwZDBkMG8uLjAyIiwiYSI6Ii4uLi4uLi4yLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjMuLi4uLi4uMjExLjEuLjMuMi4uLi4uLi4uLi4uLi4uLi4uLi4wLi4uLi40LiIsInYiOiIwMDIwMDAwMDAwMDAwMDAwMDAwMDAyMDMwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMjQxMDUwMDAwMDA0MDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[0,3]] },
    // 2
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[1,1]] },
    // 3
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[3,3]] },
    // 4
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[4,1]] },
    // 5
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[5,2]] },
    // 6
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[6,4]] },
    // 7
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[8,1]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[9,1]] },
    // 9
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[10,2]] },
    // 10
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[11,3]] },
    // 11
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[12,1]] },
    // 12
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[13,2]] },
    // 13
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[14,1]] },
    // 14
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[15,2]] },
    // 15
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[16,1]] },
    // 16
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[17,2]] },
    // 17
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[18,4]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[19,1]] },
    // 19
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[20,4]] },
    // 20
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[22,1]] },
    // 21
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[24,1]] },
    // 22
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[25,2]] },
    // 23
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[26,3]] },
    // 24
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[27,1]] },
    // 25
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[29,1]] },
    // 26
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[30,3]] },
    // 27
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[31,2]] },
    // 28
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[32,1]] },
    // 29
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[33,3]] },
    // 30
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[34,4]] },
    // 31
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[35,1]] },
    // 32
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[37,3]] },
    // 33
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[38,2]] },
    // 34
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[39,1]] },
    // 35
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[40,3]] },
    // 36
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[41,2]] },
    // 37
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[42,1]] },
    // 38
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[43,2]] },
    // 39
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[49,2]] },
    // 40
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[50,1]] },
    // 41
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[52,3]] },
    // 42
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[54,1]] },
    // 43
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[55,4]] },
    // 44
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[56,3]] },
    // 45
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[57,4]] },
    // 46
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[58,3]] },
    // 47
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[59,2]] },
    // 48
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[60,1]] },
    // 49
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[61,2]] },
    // 50
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[62,1]] },
    // 51
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[63,3]] },
    // 52
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[67,2]] },
    // 53
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[69,2]] },
    // 54
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[70,1]] },
    // 55
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[71,2]] },
    // 56
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[72,1]] },
    // 57
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[74,1]] },
    // 58
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[76,1]] },
    // 59
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[77,3]] },
    // 60
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[78,1]] },
    // 61
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
