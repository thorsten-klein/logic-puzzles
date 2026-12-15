// Seethrough, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('seethrough', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2VldGhyb3VnaCIsImQiOnsibiI6NywiZyI6Ijc4Nzc4LjYuMjIuMi41Mi4uNS40LjMuNi4uLjUyNC40NS40Li4uMy40Ni43NS4uNTUifX0',
  steps: [
    // 1
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[0,2]] },
    // 2
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[1,2]] },
    // 3
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[42,2]] },
    // 4
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[43,2]] },
    // 5
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[44,2]] },
    // 6
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[45,2]] },
    // 7
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[46,2]] },
    // 8
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[50,2]] },
    // 9
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[6,1]] },
    // 10
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[7,1]] },
    // 11
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[53,2]] },
    // 12
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[9,1]] },
    // 13
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[10,1]] },
    // 14
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[55,2]] },
    // 15
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[57,1]] },
    // 16
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[2,2]] },
    // 17
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[3,2]] },
    // 18
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[4,2]] },
    // 19
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[5,2]] },
    // 20
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[37,2]] },
    // 21
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[38,2]] },
    // 22
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[39,2]] },
    // 23
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[48,1]] },
    // 24
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[35,2]] },
    // 25
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[49,1]] },
    // 26
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[51,1]] },
    // 27
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[8,2]] },
    // 28
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[52,1]] },
    // 29
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[60,1]] },
    // 30
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[62,2]] },
    // 31
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[69,2]] },
    // 32
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[76,2]] },
    // 33
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[29,1]] },
    // 34
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[27,2]] },
    // 35
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[78,2]] },
    // 36
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[83,1]] },
    // 37
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[11,2]] },
    // 38
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[23,2]] },
    // 39
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[22,1]] },
    // 40
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[34,2]] },
    // 41
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[33,1]] },
    // 42
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[40,2]] },
    // 43
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[41,2]] },
    // 44
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[36,1]] },
    // 45
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[65,2]] },
    // 46
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[71,2]] },
    // 47
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[64,1]] },
    // 48
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[25,2]] },
    // 49
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[26,1]] },
    // 50
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[24,2]] },
    // 51
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[28,2]] },
    // 52
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[63,1]] },
    // 53
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[12,2]] },
    // 54
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[18,2]] },
    // 55
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[19,2]] },
    // 56
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[67,2]] },
    // 57
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[70,1]] },
    // 58
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[30,2]] },
    // 59
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[74,2]] },
    // 60
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[75,2]] },
    // 61
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[77,2]] },
    // 62
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[79,1]] },
    // 63
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[20,2]] },
    // 64
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[21,1]] },
    // 65
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[56,1]] },
    // 66
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[13,2]] },
    // 67
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[14,1]] },
    // 68
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[15,2]] },
    // 69
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[58,2]] },
    // 70
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[59,2]] },
    // 71
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[66,2]] },
    // 72
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[72,2]] },
    // 73
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[73,1]] },
    // 74
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[16,2]] },
    // 75
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[17,2]] },
    // 76
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[31,2]] },
    // 77
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[32,2]] },
    // 78
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[80,1]] },
    // 79
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[81,2]] },
    // 80
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[82,1]] },
    // 81
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[68,2]] },
    // 82
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[61,1]] },
    // 83
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[54,2]] },
    // 84
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
