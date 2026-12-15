// Castle Wall, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjcsImMiOjcsInciOiIuYi4uLi4uLi4uLi4uLi4uLi53Zy4uZy4uLi4uYi4uLi4uLi4uZy4uLi4uLmIuLi4uIiwibiI6Ii4sMzMsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwzMiwuLC4sLiwuLC4sLiwuLC4sLiw0MywuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwxMCwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[0,2],[1,2],[43,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[15,2],[16,2],[53,2],[60,2]] },
    // 4
    { hint: "This 3 needs every open segment in the arrow's direction.",
      set: [[12,1],[13,1],[14,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[57,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[58,2]] },
    // 7
    { hint: "The loop never enters a wall cell.",
      set: [[17,2],[54,2],[61,2]] },
    // 8
    { hint: "The loop never enters a wall cell.",
      set: [[18,2],[19,2],[64,2]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[24,2],[63,2],[70,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 14
    { hint: "The loop never enters a wall cell.",
      set: [[31,2],[32,2],[72,2],[79,2]] },
    // 15
    { hint: "The loop never enters a wall cell.",
      set: [[37,2],[38,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 22
    { hint: "This 4 needs every open segment in the arrow's direction.",
      set: [[26,1],[27,1],[28,1],[29,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[73,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[74,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2],[75,2]] },
    // 28
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[44,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 31
    { hint: "This 3 needs every open segment in the arrow's direction.",
      set: [[3,1],[4,1],[5,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[52,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
