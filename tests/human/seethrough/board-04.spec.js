// Seethrough, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('seethrough', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2VldGhyb3VnaCIsImQiOnsibiI6NiwiZyI6IjZhLi41NjMuLjMzMTQuOC4uLjMuNDM0My41Ny40Li4uNi4zMiJ9fQ',
  steps: [
    // 1
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[0,2]] },
    // 2
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[1,2]] },
    // 3
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[2,2]] },
    // 4
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[3,2]] },
    // 5
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[4,2]] },
    // 6
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[12,2]] },
    // 7
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[30,2]] },
    // 8
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[31,2]] },
    // 9
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[34,1]] },
    // 10
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[35,2]] },
    // 11
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[9,1]] },
    // 12
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[36,1]] },
    // 13
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[5,2]] },
    // 14
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[6,2]] },
    // 15
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[7,1]] },
    // 16
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[10,2]] },
    // 17
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[37,2]] },
    // 18
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[39,2]] },
    // 19
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[40,2]] },
    // 20
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[41,1]] },
    // 21
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[43,2]] },
    // 22
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[44,2]] },
    // 23
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[46,2]] },
    // 24
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[49,2]] },
    // 25
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[50,2]] },
    // 26
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[55,2]] },
    // 27
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[20,1]] },
    // 28
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[21,1]] },
    // 29
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[22,2]] },
    // 30
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[23,2]] },
    // 31
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[38,2]] },
    // 32
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[52,1]] },
    // 33
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[8,2]] },
    // 34
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[18,2]] },
    // 35
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[17,1]] },
    // 36
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[19,2]] },
    // 37
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[24,2]] },
    // 38
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[28,2]] },
    // 39
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[45,1]] },
    // 40
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[33,2]] },
    // 41
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[51,2]] },
    // 42
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[56,2]] },
    // 43
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[16,1]] },
    // 44
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[32,1]] },
    // 45
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[11,2]] },
    // 46
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[13,2]] },
    // 47
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[14,1]] },
    // 48
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[42,1]] },
    // 49
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[15,2]] },
    // 50
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[47,2]] },
    // 51
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[48,2]] },
    // 52
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[53,1]] },
    // 53
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[29,2]] },
    // 54
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[27,1]] },
    // 55
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[25,2]] },
    // 56
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[26,2]] },
    // 57
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[54,2]] },
    // 58
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[57,1]] },
    // 59
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[58,2]] },
    // 60
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
