// Makaro, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('makaro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWFrYXJvIiwiZCI6eyJuIjoxMCwiZyI6IjBqMGowMzBjMGMwaDBpMGEwYS4uMGowMzAzMGwwbDBoMDIwYS4uMHUuLjAzMG4wbDBsMGgwMjBhMHYuLjA2MDgwODBzMGwwMjAyMDIwMDAwMDYwNjA4MDgwZjBmMGYwYi4uMDAwNi4uMDcwbTBtMGYwYjBiLi4wOTA3MDcwNy4uMG0wZTBlMGUuLjA5MHAwcC4uMHIuLjBlMHEwMTAxMDkwNTA1MDUuLjBkMGcwNDA0MDEwazBvMG8wNTA1MGQwZDB0MDQwazBrIiwiYSI6Ii4uLi4uLi4uLjQuLi4uLi4uLjIuMS4uLi4uLi4uNC4uLi4uLi4uLi4uLi4uLi4uLjQuLjQuLi4uLi4yLi4uLjMuLi4uMi4uLjEuMy4uLi4uLi4uMi4uLi4uLi4uLi4uLi4uLi4iLCJ2IjoiMDAwMTAwMDAwMDAwMDQzMDQwMDAwMDAwMDAwMzAwMDAwMDIwMTAwMDAwNDAwMDAwMDA0MDAwMDMwMDAwMDAyMDAwMDAwMDEwMDAwMDAwMDAwMDAwMzAyMDAwMDA0MzAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[0,1]] },
    // 2
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[1,3]] },
    // 3
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[2,4]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[5,3]] },
    // 6
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[6,1]] },
    // 7
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[7,4]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[8,1]] },
    // 9
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[10,2]] },
    // 10
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[11,1]] },
    // 11
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[12,3]] },
    // 12
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[15,1]] },
    // 13
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[17,2]] },
    // 14
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[19,1]] },
    // 15
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[21,2]] },
    // 16
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[22,1]] },
    // 17
    { hint: "Only 5 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[23,5]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[24,1]] },
    // 19
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[25,2]] },
    // 20
    { hint: "Only 5 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[26,5]] },
    // 21
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[28,1]] },
    // 22
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[30,3]] },
    // 23
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[31,1]] },
    // 24
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[32,2]] },
    // 25
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[33,1]] },
    // 26
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[35,3]] },
    // 27
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[37,2]] },
    // 28
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[38,3]] },
    // 29
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[39,1]] },
    // 30
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[40,1]] },
    // 31
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[41,2]] },
    // 32
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[43,3]] },
    // 33
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[44,4]] },
    // 34
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[45,1]] },
    // 35
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[46,2]] },
    // 36
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[47,3]] },
    // 37
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[49,2]] },
    // 38
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[52,1]] },
    // 39
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[53,2]] },
    // 40
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[54,1]] },
    // 41
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[56,1]] },
    // 42
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[57,2]] },
    // 43
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[59,1]] },
    // 44
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[60,3]] },
    // 45
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[61,4]] },
    // 46
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[64,3]] },
    // 47
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[65,1]] },
    // 48
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[66,2]] },
    // 49
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[67,3]] },
    // 50
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[69,2]] },
    // 51
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[71,2]] },
    // 52
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[73,1]] },
    // 53
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[75,4]] },
    // 54
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[76,1]] },
    // 55
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[77,2]] },
    // 56
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[78,1]] },
    // 57
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[79,3]] },
    // 58
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[80,2]] },
    // 59
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[81,1]] },
    // 60
    { hint: "Only 5 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[82,5]] },
    // 61
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[85,1]] },
    // 62
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[87,1]] },
    // 63
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[88,3]] },
    // 64
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[89,2]] },
    // 65
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[90,1]] },
    // 66
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[91,2]] },
    // 67
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[94,1]] },
    // 68
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[95,2]] },
    // 69
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[96,1]] },
    // 70
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[97,3]] },
    // 71
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[99,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
