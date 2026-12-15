// Castle Wall, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjYsImMiOjYsInciOiIuLi4uLi4uLi5nZy4uZy4uZy4uYi4uLi5iLmIuLmcuLi4uLi4iLCJuIjoiLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwwMCwuLC4sLiwuLDEzLC4sMTAsLiwuLC4sLiwuLC4sLiwuLC4ifX0',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[7,2],[8,2],[33,2],[39,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[9,2],[34,2],[40,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[10,2],[11,2],[37,2],[43,2]] },
    // 4
    { hint: "The loop never enters a wall cell.",
      set: [[13,2],[14,2],[46,2]] },
    // 5
    { hint: "The loop never enters a wall cell.",
      set: [[15,2],[16,2],[49,2]] },
    // 6
    { hint: "This 0 already has all its loop segments in the arrow's direction.",
      set: [[31,2]] },
    // 7
    { hint: "The loop never enters a wall cell.",
      set: [[20,2],[48,2],[54,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 11
    { hint: "The loop never enters a wall cell.",
      set: [[21,2],[22,2],[50,2],[56,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 15
    { hint: "The loop never enters a wall cell.",
      set: [[24,2],[53,2],[59,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 17
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[23,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 23
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[32,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
