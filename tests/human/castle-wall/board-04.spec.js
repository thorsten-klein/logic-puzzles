// Castle Wall, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjgsImMiOjgsInciOiIuLmcuLi4uLmIuLi4uLncuLmcuLmd3Li4uLi4uLi5nLmJnLi4uZy4uLi4uZy4uLi4uLi4uZy4uLi4uLi5nLi5nIiwibiI6Ii4sLiwuLC4sLiwuLC4sLiwwMywuLC4sLiwuLC4sMzEsLiwuLC4sLiwuLC4sMTIsLiwuLC4sLiwuLC4sLiwuLC4sLiwzMywuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[1,2],[2,2],[58,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[7,2],[56,2],[64,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 5
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[8,2],[9,2],[10,2],[11,2],[12,2],[13,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 8
    { hint: "The loop never enters a wall cell.",
      set: [[62,2],[70,2]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[14,2],[15,2],[73,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 11
    { hint: "The loop never enters a wall cell.",
      set: [[17,2],[18,2],[68,2],[76,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 13
    { hint: "The loop never enters a wall cell.",
      set: [[19,2],[69,2],[77,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 15
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[16,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 17
    { hint: "The loop never enters a wall cell.",
      set: [[26,2],[27,2],[78,2],[86,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 19
    { hint: "This 3 needs every open segment in the arrow's direction.",
      set: [[94,1],[102,1],[110,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[41,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2],[48,2]] },
    // 22
    { hint: "The loop never enters a wall cell.",
      set: [[28,2],[80,2],[88,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 24
    { hint: "The loop never enters a wall cell.",
      set: [[29,2],[81,2],[89,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 26
    { hint: "The loop never enters a wall cell.",
      set: [[32,2],[33,2],[85,2],[93,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 29
    { hint: "This 3 needs every open segment in the arrow's direction.",
      set: [[30,1],[31,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2],[91,2]] },
    // 31
    { hint: "The loop never enters a wall cell.",
      set: [[37,2],[38,2],[99,2]] },
    // 32
    { hint: "The loop never enters a wall cell.",
      set: [[45,2],[46,2],[100,2],[108,2]] },
    // 33
    { hint: "The loop never enters a wall cell.",
      set: [[52,2],[53,2]] },
    // 34
    { hint: "The loop never enters a wall cell.",
      set: [[55,2],[111,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
