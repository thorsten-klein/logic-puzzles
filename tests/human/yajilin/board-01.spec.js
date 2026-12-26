// Yajilin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6ImQxLi4uLi4uLi5kMS4uLi51MC4uLi4uLi4ubDEuLnUxdTEuLnIwLi51MXUxLi4uLi4uIiwicHJlc2V0IjoiMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 3
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[2,1],[22,1]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[25,2]] },
    // 5
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[5,1],[26,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2],[27,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[23,2],[28,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[10,2],[11,2],[33,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[30,2],[35,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[31,2],[36,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 20
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[15,2],[38,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
