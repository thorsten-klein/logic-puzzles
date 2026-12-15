// Yajilin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4ucjIuLmwybDIuLi4uLi4uLnIwZDB1MS4uLi4uLmwxbDF1MS4udTEuLi4uLi4uLi4udTEuLmwxbDEuLi4uLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[1,2],[31,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 3
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[5,1],[36,1]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[3,2],[33,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 6
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[34,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[8,2],[39,2]] },
    // 9
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[6,1],[38,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[9,2],[40,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[13,2],[45,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[46,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[16,2],[43,2],[49,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[21,2],[55,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[23,2],[51,2],[57,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[52,2],[58,2]] },
    // 20
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[18,1],[19,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
