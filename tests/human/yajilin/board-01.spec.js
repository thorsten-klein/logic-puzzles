// Yajilin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6ImQxLi4uLi4uLi5kMS4uLi4uLi4uLi4uLi4udTEuLnUxLi4uLi4uLi51MXUwcjAuLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[25,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[10,2],[11,2],[28,2],[33,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[30,2],[35,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[17,2],[36,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[37,2]] },
    // 9
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[13,1],[31,1]] },
    // 10
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[1,1],[21,1]] },
    // 11
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[19,1],[38,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 13
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 25
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[5,1],[27,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
