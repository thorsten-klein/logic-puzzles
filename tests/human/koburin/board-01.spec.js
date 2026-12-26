// Koburin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4uLjEuLjIuMDEuLi4uLi4xLjExLjEifX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[5,2],[21,2],[26,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[24,2],[29,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[8,2],[9,2],[31,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[27,2],[32,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[15,2],[34,2],[39,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[16,2],[17,2],[36,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[18,2],[37,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 13
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[2,1],[23,1]] },
    // 14
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[28,1],[33,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
