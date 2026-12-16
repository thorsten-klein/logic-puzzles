// Yajilin, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uZDIuLi4uLi4uLi4uLi5kMi4uLi4uLi4uLi5sMS4uLi51MS4uLi5kMS4ubDIuLnUydTEuLi4uZDFsMWQxLi51Mi4uLi4uLmwxdTFkMS4uLi51Mi4uLi4uLmwybDIuLnUzdTJ1Mi4uLi4uLi4uLi51M3UydTIuLmwxLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[1,2],[57,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[64,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[13,2],[62,2],[70,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[15,2],[65,2],[73,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[17,2],[18,2],[68,2],[76,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[19,2],[20,2],[78,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[21,2],[80,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[81,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[84,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[77,2],[85,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 15
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[11,1],[61,1]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[27,2],[86,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[28,2],[88,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[31,2],[32,2],[92,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[33,2],[93,2]] },
    // 20
    { hint: "The loop never passes through an arrow cell.",
      set: [[34,2],[94,2]] },
    // 21
    { hint: "The loop never passes through an arrow cell.",
      set: [[35,2],[36,2],[89,2],[97,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[39,2],[40,2],[101,2]] },
    // 25
    { hint: "The loop never passes through an arrow cell.",
      set: [[41,2],[102,2]] },
    // 26
    { hint: "The loop never passes through an arrow cell.",
      set: [[42,2],[104,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 28
    { hint: "The loop never passes through an arrow cell.",
      set: [[43,2],[105,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 30
    { hint: "The loop never passes through an arrow cell.",
      set: [[44,2],[98,2],[106,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 32
    { hint: "The loop never passes through an arrow cell.",
      set: [[52,2],[53,2],[108,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 34
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[45,1],[99,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 52
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[9,1],[66,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 58
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[30,1],[90,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
