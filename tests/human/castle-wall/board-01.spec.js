// Castle Wall, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjUsImMiOjUsInciOiIuLi4uLi4uLi5iLmcuLmIuLi4uLi5iLmIuIiwibiI6Ii4sLiwuLC4sLiwuLC4sLiwuLDIyLC4sLiwuLC4sMTIsLiwuLC4sLiwuLC4sMTAsLiwyMCwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[7,2],[24,2],[29,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[8,2],[9,2],[26,2],[31,2]] },
    // 4
    { hint: "The loop never enters a wall cell.",
      set: [[11,2],[34,2]] },
    // 5
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[10,1]] },
    // 6
    { hint: "The loop never enters a wall cell.",
      set: [[16,2],[17,2],[36,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 8
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[21,1]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[18,2],[19,2],[38,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose C2–D2 gets a cross.\nThen A2–B2 and B2–C2 get a line: this 2 needs every open segment in the arrow's direction.\nNow the cell at B2 has more than two lines. So C2–D2 gets a line.",
      set: [[6,1]] },
    // 14
    { hint: "Suppose D1–D2 gets a cross.\nThen D2–D3 and D3–D4 get a line: this 2 needs every open segment in the arrow's direction.\nNow the cell at D3 has more than two lines. So D1–D2 gets a line.",
      set: [[23,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 19
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[0,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 23
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
