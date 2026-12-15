// Castle Wall, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjUsImMiOjUsInciOiIuLmIuLi4uLmcuLmcuLi4udy4uLi4uLmcuIiwibiI6Ii4sLiwwMiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDEzLC4sLiwuLC4sLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[1,2],[2,2],[22,2]] },
    // 2
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[0,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 5
    { hint: "The loop never enters a wall cell.",
      set: [[6,2],[7,2],[23,2],[28,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[8,2],[9,2],[26,2],[31,2]] },
    // 10
    { hint: "The loop never enters a wall cell.",
      set: [[12,2],[13,2],[36,2]] },
    // 11
    { hint: "The loop never enters a wall cell.",
      set: [[18,2],[19,2],[38,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 25
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[15,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
