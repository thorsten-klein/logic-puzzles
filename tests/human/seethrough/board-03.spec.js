// Seethrough, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('seethrough', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2VldGhyb3VnaCIsImQiOnsibiI6NiwiZyI6Ii4xMi40NDIyLi4uNy4uNS44LjIxMi4uNDU1NS4uLjYuNWE2NSJ9fQ',
  steps: [
    // 1
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[8,2]] },
    // 2
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[9,2]] },
    // 3
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[12,2]] },
    // 4
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[13,2]] },
    // 5
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[25,2]] },
    // 6
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[26,2]] },
    // 7
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[27,2]] },
    // 8
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[28,2]] },
    // 9
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[29,2]] },
    // 10
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[33,2]] },
    // 11
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[39,2]] },
    // 12
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[41,2]] },
    // 13
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[45,2]] },
    // 14
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[46,2]] },
    // 15
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[51,2]] },
    // 16
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[54,2]] },
    // 17
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[48,1]] },
    // 18
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[20,2]] },
    // 19
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[21,2]] },
    // 20
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[22,2]] },
    // 21
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[23,2]] },
    // 22
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[24,1]] },
    // 23
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[56,1]] },
    // 24
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[50,2]] },
    // 25
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[44,1]] },
    // 26
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[57,2]] },
    // 27
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[58,2]] },
    // 28
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[52,1]] },
    // 29
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[10,2]] },
    // 30
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[11,2]] },
    // 31
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[14,2]] },
    // 32
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[34,2]] },
    // 33
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[38,1]] },
    // 34
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[40,2]] },
    // 35
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[59,1]] },
    // 36
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[7,2]] },
    // 37
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[6,1]] },
    // 38
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[35,2]] },
    // 39
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[47,2]] },
    // 40
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[53,2]] },
    // 41
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[4,1]] },
    // 42
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[3,2]] },
    // 43
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[2,1]] },
    // 44
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[1,2]] },
    // 45
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[0,1]] },
    // 46
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[19,1]] },
    // 47
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[30,2]] },
    // 48
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[31,1]] },
    // 49
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[32,2]] },
    // 50
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[37,2]] },
    // 51
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[43,1]] },
    // 52
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[5,2]] },
    // 53
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[36,1]] },
    // 54
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[15,2]] },
    // 55
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[16,1]] },
    // 56
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[17,2]] },
    // 57
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[18,1]] },
    // 58
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[42,2]] },
    // 59
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
