// Patchwork, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('patchwork', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGF0Y2h3b3JrIiwiZCI6eyJuIjo5LCJnIjoiMDAwMDAwMDEwMTAxMDIwMzA0MDUwNjA3MDgwOTBhMDIwMzA0MDUwNjA3MDgwOTBhMDIwMzA0MDUwNjA3MDgwOTBhMGIwYjBiMGMwYzBjMGQwZTBlMGUwZjBnMGgwaTBqMGQwazBrMGswZjBnMGgwaTBqMGQwbDBsMGwwZjBnMGgwaTBqMG0wbTBtMG4wbjBuMG8wbzBvMHAwcDBwMHEwcTBxIiwidiI6IjAzMDAwMDAwMDAwMDAwMDEwMDAyMDAwMDAwMDAwMDEwMDAwMTAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMzAwMDAwMDAwMDAzMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[0,2]] },
    // 2
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[2,1]] },
    // 3
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[3,3]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[5,1]] },
    // 6
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[6,3]] },
    // 7
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[7,2]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[8,1]] },
    // 9
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[9,3]] },
    // 10
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[10,1]] },
    // 11
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[11,3]] },
    // 12
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[12,2]] },
    // 13
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[13,1]] },
    // 14
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[14,2]] },
    // 15
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[16,3]] },
    // 16
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[17,2]] },
    // 17
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[18,1]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[20,1]] },
    // 19
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[21,3]] },
    // 20
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[22,2]] },
    // 21
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[23,3]] },
    // 22
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[24,2]] },
    // 23
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[25,1]] },
    // 24
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[26,3]] },
    // 25
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[27,2]] },
    // 26
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[28,3]] },
    // 27
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[29,2]] },
    // 28
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[31,3]] },
    // 29
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[32,1]] },
    // 30
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[33,3]] },
    // 31
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[34,2]] },
    // 32
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[36,1]] },
    // 33
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[37,2]] },
    // 34
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[38,3]] },
    // 35
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[39,2]] },
    // 36
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[40,1]] },
    // 37
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[41,3]] },
    // 38
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[42,2]] },
    // 39
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[43,1]] },
    // 40
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[44,3]] },
    // 41
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[45,3]] },
    // 42
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[46,1]] },
    // 43
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[47,2]] },
    // 44
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[48,1]] },
    // 45
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[49,3]] },
    // 46
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[51,1]] },
    // 47
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[52,3]] },
    // 48
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[53,2]] },
    // 49
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[54,2]] },
    // 50
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[55,3]] },
    // 51
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[56,1]] },
    // 52
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[57,3]] },
    // 53
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[58,2]] },
    // 54
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[59,1]] },
    // 55
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[60,3]] },
    // 56
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[61,2]] },
    // 57
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[62,1]] },
    // 58
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[63,1]] },
    // 59
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[64,2]] },
    // 60
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[66,2]] },
    // 61
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[67,1]] },
    // 62
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[68,3]] },
    // 63
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[69,2]] },
    // 64
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[70,1]] },
    // 65
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[71,3]] },
    // 66
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[72,3]] },
    // 67
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[73,1]] },
    // 68
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[74,2]] },
    // 69
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[75,1]] },
    // 70
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[77,2]] },
    // 71
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[78,1]] },
    // 72
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[79,3]] },
    // 73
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
