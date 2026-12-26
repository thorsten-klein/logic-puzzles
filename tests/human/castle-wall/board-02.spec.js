// Castle Wall, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjYsImMiOjYsInciOiJiZy4uLi4uLi4uLi4uLi4uZ2Iud2cuZy4ud2cuLi4uLi4uLmciLCJuIjoiMzEsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwyMiwuLDEwLC4sLiwuLC4sLiwxMywuLC4sLiwuLC4sLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[0,2],[30,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[1,2],[31,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[13,2],[14,2],[40,2],[46,2]] },
    // 4
    { hint: "The loop never enters a wall cell.",
      set: [[41,2],[47,2]] },
    // 5
    { hint: "The loop never enters a wall cell.",
      set: [[15,2],[16,2],[43,2],[49,2]] },
    // 6
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[37,1]] },
    // 7
    { hint: "The loop never enters a wall cell.",
      set: [[17,2],[44,2],[50,2]] },
    // 8
    { hint: "The loop never enters a wall cell.",
      set: [[18,2],[19,2],[52,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 10
    { hint: "The loop never enters a wall cell.",
      set: [[20,2],[21,2],[55,2]] },
    // 11
    { hint: "The loop never enters a wall cell.",
      set: [[22,2],[56,2]] },
    // 12
    { hint: "The loop never enters a wall cell.",
      set: [[29,2],[59,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 14
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[23,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 26
    { hint: "This 3 already has all its loop segments in the arrow's direction.",
      set: [[36,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 31
    { hint: "This 2 needs every open segment in the arrow's direction.",
      set: [[12,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
