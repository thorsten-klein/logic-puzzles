// Castle Wall, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjcsImMiOjcsInciOiIuYi4uLi4uYi4uLi53Li4uLi4uLi4uZy5nLi4uZy4uZy4uZy5nLi4uLi4uLmcuYi5nIiwibiI6Ii4sNDMsLiwuLC4sLiwuLDIzLC4sLiwuLC4sMjEsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sMTAsLiwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[0,2],[1,2],[43,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 3
    { hint: "This 4 needs every open segment in the arrow's direction.",
      set: [[2,1],[3,1],[4,1],[5,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[6,2],[49,2]] },
    // 10
    { hint: "The loop never enters a wall cell.",
      set: [[10,2],[11,2],[54,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 12
    { hint: "The loop never enters a wall cell.",
      set: [[18,2],[19,2],[57,2],[64,2]] },
    // 13
    { hint: "The loop never enters a wall cell.",
      set: [[20,2],[21,2],[59,2],[66,2]] },
    // 14
    { hint: "The loop never enters a wall cell.",
      set: [[24,2],[63,2],[70,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 17
    { hint: "The loop never enters a wall cell.",
      set: [[26,2],[27,2],[73,2]] },
    // 18
    { hint: "The loop never enters a wall cell.",
      set: [[29,2],[69,2],[76,2]] },
    // 19
    { hint: "The loop never enters a wall cell.",
      set: [[30,2],[31,2],[71,2],[78,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 24
    { hint: "The loop never enters a wall cell.",
      set: [[38,2],[79,2]] },
    // 25
    { hint: "The loop never enters a wall cell.",
      set: [[39,2],[40,2],[81,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 27
    { hint: "The loop never enters a wall cell.",
      set: [[41,2],[83,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 30
    { hint: "Suppose D2–E2 gets a cross.\nThen B2–C2 and C2–D2 get a line: this 2 needs every open segment in the arrow's direction.\nNow the cell at C2 has more than two lines. So D2–E2 gets a line.",
      set: [[9,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 32
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[60,2],[67,2],[74,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 35
    { hint: "Suppose F4–F5 gets a cross.\nThen F3–F4 and F5–F6 get a line: this 2 needs every open segment in the arrow's direction.\nNow the line can not go on from the cell at F5. So F4–F5 gets a line.",
      set: [[68,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 43
    { hint: "This 2 already has all its loop segments in the arrow's direction.",
      set: [[61,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[51,2]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[52,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
