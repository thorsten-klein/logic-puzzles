// Seethrough, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('seethrough', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2VldGhyb3VnaCIsImQiOnsibiI6NCwiZyI6IjM2My4zLi4uMy41Li4uLjYifX0',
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
      set: [[7,2]] },
    // 5
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[9,2]] },
    // 6
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[10,2]] },
    // 7
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[11,2]] },
    // 8
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[12,1]] },
    // 9
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[3,2]] },
    // 10
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[6,2]] },
    // 11
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[13,2]] },
    // 12
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[14,1]] },
    // 13
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[8,2]] },
    // 14
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[15,2]] },
    // 15
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[16,1]] },
    // 16
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[4,2]] },
    // 17
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[5,2]] },
    // 18
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[17,2]] },
    // 19
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[18,2]] },
    // 20
    { hint: "This door must stay open: a wall here would hide too much or cut off a room.",
      set: [[19,2]] },
    // 21
    { hint: "A wall goes here: an open door would let a number see too much.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
