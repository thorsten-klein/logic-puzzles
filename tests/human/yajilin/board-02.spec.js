// Yajilin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6InIyLi5kMmwxLi5sMmQycjEuLi4uLi4uLi4uLi4uLi4ubDEuLnUxLi5kMWwwdTEuLmQxLi4uLmwxbDEuLi4uLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[30,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[1,2],[2,2],[32,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[3,2],[33,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[35,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[5,2],[36,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[6,2],[37,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[14,2],[40,2],[46,2]] },
    // 10
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[8,1],[9,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[42,2],[48,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 15
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[11,1],[43,1]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[16,2],[17,2],[44,2],[50,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[45,2],[51,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[19,2],[52,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 21
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[54,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 23
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[23,2],[57,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[58,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 29
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[26,1],[55,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 32
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[12,1],[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
