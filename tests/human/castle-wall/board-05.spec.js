// Castle Wall, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjksImMiOjksInciOiJnLi4uLi4uLmIuYmIuLncuLi4uLi4uLi4uLi4uLnd3Zy4uYi4uLi4uLi4uLmJiLi4uLi4uLmIuLi4uLi5nLi4uZy4uZy4uLmcuLmdnLi4uZy4iLCJuIjoiLiwuLC4sLiwuLC4sLiwuLDQyLC4sMzEsMjEsLiwuLDIxLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwxMywxMCwuLC4sLiwyMSwuLC4sLiwuLC4sLiwuLC4sLiwxMiwxMywuLC4sLiwuLC4sLiwuLDEwLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[0,2],[72,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[7,2],[80,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[8,2],[9,2],[73,2],[82,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 6
    { hint: "The loop never enters a wall cell.",
      set: [[10,2],[74,2],[83,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 8
    { hint: "This 4 needs every open segment in the arrow's direction.",
      set: [[3,1],[4,1],[5,1],[6,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 14
    { hint: "The loop never enters a wall cell.",
      set: [[12,2],[13,2],[86,2]] },
    // 15
    { hint: "The loop never enters a wall cell.",
      set: [[25,2],[26,2],[92,2],[101,2]] },
    // 16
    { hint: "The loop never enters a wall cell.",
      set: [[27,2],[93,2],[102,2]] },
    // 17
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[84,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 20
    { hint: "The loop never enters a wall cell.",
      set: [[28,2],[94,2],[103,2]] },
    // 21
    { hint: "The loop never enters a wall cell.",
      set: [[30,2],[31,2],[97,2],[106,2]] },
    // 22
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[29,1]] },
    // 23
    { hint: "The loop never enters a wall cell.",
      set: [[39,2],[107,2],[116,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 25
    { hint: "The loop never enters a wall cell.",
      set: [[40,2],[108,2],[117,2]] },
    // 26
    { hint: "The loop never enters a wall cell.",
      set: [[47,2],[125,2]] },
    // 27
    { hint: "This 1 needs every open segment in the arrow's direction.",
      set: [[89,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[88,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 33
    { hint: "The loop never enters a wall cell.",
      set: [[53,2],[54,2],[123,2],[132,2]] },
    // 34
    { hint: "The loop never enters a wall cell.",
      set: [[56,2],[57,2],[127,2],[136,2]] },
    // 35
    { hint: "The loop never enters a wall cell.",
      set: [[59,2],[60,2],[130,2],[139,2]] },
    // 36
    { hint: "The loop never enters a wall cell.",
      set: [[63,2],[134,2],[143,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 39
    { hint: "The loop never enters a wall cell.",
      set: [[65,2],[66,2],[137,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 44
    { hint: "The loop never enters a wall cell.",
      set: [[67,2],[138,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 46
    { hint: "The loop never enters a wall cell.",
      set: [[70,2],[142,2]] },
    // 47
    { hint: "Suppose H6–H7 gets a cross.\nThen H5–H6 and H7–H8 get a line: this 2 needs every open segment in the arrow's direction.\nNow the line can not go on from the cell at H7. So H6–H7 gets a line.",
      set: [[124,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 50
    { hint: "This 2 already has all its loop segments in the arrow's direction.",
      set: [[115,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 53
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[41,2],[42,2],[43,2],[44,2],[45,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 55
    { hint: "Suppose B5–B6 gets a cross.\nThen B3–B4, B4–B5 and B6–B7 get a line: this 3 needs every open segment in the arrow's direction.\nNow the line can not go on from the cell at B6. So B5–B6 gets a line.",
      set: [[109,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 58
    { hint: "Suppose C5–C6 gets a cross.\nThen C6–C7 and C7–C8 get a line: this 2 needs every open segment in the arrow's direction.\nNow the line can not go on from the cell at C6. So C5–C6 gets a line.",
      set: [[110,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[128,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[129,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 65
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[32,2],[35,2],[36,2],[37,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[121,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 77
    { hint: "This 3 already has all its loop segments in the arrow's direction.",
      set: [[91,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[113,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[122,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 90
    { hint: "This 2 already has all its loop segments in the arrow's direction.",
      set: [[140,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
