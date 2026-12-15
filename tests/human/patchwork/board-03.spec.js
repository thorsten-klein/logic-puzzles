// Patchwork, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('patchwork', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGF0Y2h3b3JrIiwiZCI6eyJuIjo5LCJnIjoiMDAwMDAwMDEwMjAyMDIwMzA0MDUwNTA1MDEwNjA3MDgwMzA0MDkwYTBiMDEwNjA3MDgwMzA0MDkwYTBiMGMwNjA3MDgwZDBlMDkwYTBiMGMwZjBnMGgwZDBlMGkwajBrMGMwZjBnMGgwZDBlMGkwajBrMGwwZjBnMGgwbTBuMGkwajBrMGwwbzBvMG8wbTBuMHAwcDBwMGwwcTBxMHEwbTBuIiwidiI6IjAwMDAwMDAwMDAwMDMwMDAwMDAwMDAyMzAwMDAwMDAwMDAwMDAzMDAyMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDMwMDMwMDAwMDAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[0,3]] },
    // 2
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[1,2]] },
    // 3
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[2,1]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[3,2]] },
    // 5
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[4,3]] },
    // 6
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[5,1]] },
    // 7
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[6,2]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[7,1]] },
    // 9
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[8,3]] },
    // 10
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[9,1]] },
    // 11
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[10,3]] },
    // 12
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[11,2]] },
    // 13
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[13,1]] },
    // 14
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[14,2]] },
    // 15
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[15,3]] },
    // 16
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[16,2]] },
    // 17
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[17,1]] },
    // 18
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[18,2]] },
    // 19
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[19,1]] },
    // 20
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[20,3]] },
    // 21
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[21,1]] },
    // 22
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[24,1]] },
    // 23
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[25,3]] },
    // 24
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[26,2]] },
    // 25
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[27,3]] },
    // 26
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[28,2]] },
    // 27
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[29,1]] },
    // 28
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[30,2]] },
    // 29
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[31,3]] },
    // 30
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[32,1]] },
    // 31
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[33,2]] },
    // 32
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[34,1]] },
    // 33
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[35,3]] },
    // 34
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[36,1]] },
    // 35
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[38,2]] },
    // 36
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[39,1]] },
    // 37
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[41,3]] },
    // 38
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[42,1]] },
    // 39
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[43,3]] },
    // 40
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[44,2]] },
    // 41
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[45,3]] },
    // 42
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[46,2]] },
    // 43
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[47,1]] },
    // 44
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[48,3]] },
    // 45
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[49,1]] },
    // 46
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[50,2]] },
    // 47
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[51,3]] },
    // 48
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[52,2]] },
    // 49
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[54,2]] },
    // 50
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[55,1]] },
    // 51
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[56,3]] },
    // 52
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[57,2]] },
    // 53
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[58,3]] },
    // 54
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[59,1]] },
    // 55
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[60,2]] },
    // 56
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[61,1]] },
    // 57
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[62,3]] },
    // 58
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[63,1]] },
    // 59
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[64,3]] },
    // 60
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[65,2]] },
    // 61
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[67,1]] },
    // 62
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[68,2]] },
    // 63
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[70,2]] },
    // 64
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[71,1]] },
    // 65
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[72,2]] },
    // 66
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[73,1]] },
    // 67
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[74,3]] },
    // 68
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[75,1]] },
    // 69
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[76,2]] },
    // 70
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[77,3]] },
    // 71
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[78,1]] },
    // 72
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[80,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
