// Patchwork, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('patchwork', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicGF0Y2h3b3JrIiwiZCI6eyJuIjo5LCJnIjoiMDAwMTAyMDMwMzAzMDQwNDA0MDAwMTAyMDUwNTA1MDYwNjA2MDAwMTAyMDcwNzA3MDgwOTBhMGIwYzBjMGMwZDBlMDgwOTBhMGIwZjBmMGYwZDBlMDgwOTBhMGIwZzBoMGkwZDBlMGowazBsMG0wZzBoMGkwbjBvMGowazBsMG0wZzBoMGkwbjBvMGowazBsMG0wcDBwMHAwbjBvMHEwcTBxIiwidiI6IjAwMDAwMDAwMDAwMDAyMDAwMDAwMTAwMjAwMTAwMDAwMDAwMzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMzAwMTAwMDAwMDAwMDAwMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[1,2]] },
    // 3
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[2,3]] },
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
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[9,3]] },
    // 11
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[10,1]] },
    // 12
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[11,2]] },
    // 13
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[12,1]] },
    // 14
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[14,3]] },
    // 15
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[15,1]] },
    // 16
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[16,3]] },
    // 17
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[17,2]] },
    // 18
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[18,2]] },
    // 19
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[19,3]] },
    // 20
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[21,3]] },
    // 21
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[22,1]] },
    // 22
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[24,3]] },
    // 23
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[25,2]] },
    // 24
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[27,3]] },
    // 25
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[28,2]] },
    // 26
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[29,3]] },
    // 27
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[30,1]] },
    // 28
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[31,2]] },
    // 29
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[32,1]] },
    // 30
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[33,2]] },
    // 31
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[34,1]] },
    // 32
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[36,2]] },
    // 33
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[37,3]] },
    // 34
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[38,1]] },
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
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[42,1]] },
    // 39
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[43,3]] },
    // 40
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[44,2]] },
    // 41
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[45,1]] },
    // 42
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[46,2]] },
    // 43
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[47,3]] },
    // 44
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[48,1]] },
    // 45
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[49,3]] },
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
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[53,1]] },
    // 50
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[54,2]] },
    // 51
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[55,1]] },
    // 52
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[56,2]] },
    // 53
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[57,3]] },
    // 54
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[59,3]] },
    // 55
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[60,2]] },
    // 56
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[61,1]] },
    // 57
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[63,1]] },
    // 58
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[64,3]] },
    // 59
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[66,2]] },
    // 60
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[67,3]] },
    // 61
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[68,2]] },
    // 62
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[69,1]] },
    // 63
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[70,3]] },
    // 64
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[71,2]] },
    // 65
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[72,3]] },
    // 66
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[73,1]] },
    // 67
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[74,2]] },
    // 68
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[75,3]] },
    // 69
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[76,2]] },
    // 70
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[77,1]] },
    // 71
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[78,3]] },
    // 72
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
