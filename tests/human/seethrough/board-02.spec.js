// Seethrough, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('seethrough', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2VldGhyb3VnaCIsImQiOnsibiI6NSwiZyI6Ii4zMy4uLjExLi40MzI1My4uMy40ODUuLjcifX0',
  steps: [
    // 1
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[16,2]] },
    // 2
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[17,2]] },
    // 3
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[18,2]] },
    // 4
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[19,2]] },
    // 5
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[20,2]] },
    // 6
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[25,2]] },
    // 7
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[29,2]] },
    // 8
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[30,2]] },
    // 9
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[34,2]] },
    // 10
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[35,2]] },
    // 11
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[8,1]] },
    // 12
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[36,2]] },
    // 13
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[31,1]] },
    // 14
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[9,2]] },
    // 15
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[39,2]] },
    // 16
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[11,1]] },
    // 17
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[10,2]] },
    // 18
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[24,1]] },
    // 19
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[3,2]] },
    // 20
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[15,2]] },
    // 21
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[14,1]] },
    // 22
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[26,2]] },
    // 23
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[4,1]] },
    // 24
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[5,1]] },
    // 25
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[21,1]] },
    // 26
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[1,2]] },
    // 27
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[2,2]] },
    // 28
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[0,1]] },
    // 29
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[22,1]] },
    // 30
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[23,2]] },
    // 31
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[27,1]] },
    // 32
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[6,2]] },
    // 33
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[7,1]] },
    // 34
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[13,2]] },
    // 35
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[28,2]] },
    // 36
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[32,1]] },
    // 37
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[12,2]] },
    // 38
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[33,2]] },
    // 39
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[37,2]] },
    // 40
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
