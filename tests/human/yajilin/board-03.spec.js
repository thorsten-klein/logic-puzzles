// Yajilin, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NywiYyI6NywiZyI6ImQyLi4uLi4uLi4uLi4uLi4uLi4ubDFsMWQxLi5yMS4uLi5yMWQxLi4uLnUxLi4uLnIxLi5sMS4uLi5kMS4uLi51MS4uLi51MmQxZDAuLi4uLi5kMXUyLi5yMWwxbDFsMS4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[42,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[9,2],[45,2],[52,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[10,2],[46,2],[53,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[11,2],[47,2],[54,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[49,2],[56,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[15,2],[59,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[16,2],[60,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[63,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[21,2],[66,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[23,2],[61,2],[68,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 14
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[55,1],[62,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 21
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[64,2],[71,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 23
    { hint: "The loop never passes through an arrow cell.",
      set: [[27,2],[28,2],[74,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[30,2],[77,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 26
    { hint: "The loop never passes through an arrow cell.",
      set: [[31,2],[78,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 28
    { hint: "The loop never passes through an arrow cell.",
      set: [[32,2],[72,2],[79,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 30
    { hint: "The loop never passes through an arrow cell.",
      set: [[35,2],[76,2],[83,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 34
    { hint: "The loop never passes through an arrow cell.",
      set: [[39,2],[80,2]] },
    // 35
    { hint: "The loop never passes through an arrow cell.",
      set: [[40,2],[81,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 42
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[19,1],[57,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 44
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[13,1],[51,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 46
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[7,1],[43,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
