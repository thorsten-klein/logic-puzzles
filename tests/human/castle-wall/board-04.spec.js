// Castle Wall, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjgsImMiOjgsInciOiIuLi4uLi4uZy4udy5nLi4uLi4uZy4uLi4uLmcuLi5nYi4uLi4uYi4uLi4uLi5iLi4uLi5nLi4uLi5iLi4uLi4uIiwibiI6Ii4sLiwuLC4sLiwuLC4sLiwuLC4sMDEsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDEwLC4sLiwuLC4sLiwwMCwuLC4sLiwuLC4sLiwuLDEyLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwwMCwuLC4sLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[6,2],[63,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[8,2],[9,2],[58,2],[66,2]] },
    // 3
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[74,2],[82,2],[90,2],[98,2],[106,2]] },
    // 4
    { hint: "The loop never enters a wall cell.",
      set: [[10,2],[11,2],[60,2],[68,2]] },
    // 5
    { hint: "The loop never enters a wall cell.",
      set: [[16,2],[17,2],[67,2],[75,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 8
    { hint: "The loop never enters a wall cell.",
      set: [[22,2],[23,2]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[26,2],[27,2],[78,2],[86,2]] },
    // 10
    { hint: "The loop never enters a wall cell.",
      set: [[79,2],[87,2]] },
    // 11
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[71,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 14
    { hint: "The loop never enters a wall cell.",
      set: [[32,2],[33,2],[85,2],[93,2]] },
    // 15
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[61,2],[69,2],[77,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 18
    { hint: "The loop never enters a wall cell.",
      set: [[39,2],[40,2],[101,2]] },
    // 19
    { hint: "The loop never enters a wall cell.",
      set: [[44,2],[45,2],[99,2],[107,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 21
    { hint: "The loop never enters a wall cell.",
      set: [[49,2],[50,2],[105,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 25
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[57,2],[65,2],[73,2],[81,2],[89,2],[97,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 53
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[38,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[83,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
