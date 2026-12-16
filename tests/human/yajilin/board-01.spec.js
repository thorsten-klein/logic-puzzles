// Yajilin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6InIxcjFyMXIxLi5kMS4uLi4uLi4uZDEuLmQwZDEuLi4uLi5sMS4uLi51MS4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[1,2],[21,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[22,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[3,2],[23,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 6
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[7,1],[29,1]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[25,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[30,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[9,2],[10,2],[27,2],[32,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[11,2],[28,2],[33,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[14,2],[37,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[16,2],[35,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 25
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
