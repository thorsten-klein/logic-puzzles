// Linesweeper, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uLi4uLi41LjMuLjMuLi4uLi4uLjIuNi4uLi4uLi4uLjUuLi4uLi4uLjMuLi4uLjIuLjMuLi4uMS4uLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[7,2],[8,2],[57,2],[65,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[9,2],[10,2],[59,2],[67,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[12,2],[13,2],[62,2],[70,2]] },
    // 4
    { hint: "The loop never passes through a numbered cell.",
      set: [[20,2],[71,2],[79,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 8
    { hint: "The loop never passes through a numbered cell.",
      set: [[21,2],[22,2],[73,2],[81,2]] },
    // 9
    { hint: "The loop never passes through a numbered cell.",
      set: [[30,2],[31,2],[83,2],[91,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[38,2],[39,2],[92,2],[100,2]] },
    // 11
    { hint: "The loop never passes through a numbered cell.",
      set: [[43,2],[44,2],[98,2],[106,2]] },
    // 12
    { hint: "The loop never passes through a numbered cell.",
      set: [[46,2],[47,2],[101,2],[109,2]] },
    // 13
    { hint: "The loop never passes through a numbered cell.",
      set: [[50,2],[51,2]] },
    // 14
    { hint: "Suppose C6–D6 gets a line.\nThen B5–B6, B6–B7, A6–B6, B6–C6, B7–B8, A7–B7, D6–D7, D7–D8, D7–E7, A8–B8 and D8–E8 get a cross: this 2 already sees the loop in 2 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at D6. So C6–D6 gets a cross.",
      set: [[37,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 16
    { hint: "Suppose D7–E7 gets a line.\nThen B6–B7, B7–B8, A7–B7, A8–B8, D7–D8 and D8–E8 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at D7. So D7–E7 gets a cross.",
      set: [[45,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 22
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[32,1],[84,1]] },
    // 23
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[40,1],[93,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[85,2]] },
    // 25
    { hint: "Suppose A8–B8 gets a line.\nThen B6–B7, B7–B8 and A7–B7 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at B8. So A8–B8 gets a cross.",
      set: [[49,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 28
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[42,1],[97,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 30
    { hint: "This 2 already sees the loop in 2 cells. The loop avoids the other cells around it.",
      set: [[36,2],[90,2]] },
    // 31
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[29,1],[82,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 38
    { hint: "This 6 already sees the loop in 6 cells. The loop avoids the other cells around it.",
      set: [[14,2],[15,2],[16,2],[66,2],[74,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 47
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[11,2],[17,2],[18,2],[60,2],[68,2],[75,2],[76,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 53
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[19,2],[78,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 56
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[27,1],[87,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 58
    { hint: "Suppose G8–H8 gets a line.\nThen G6–G7, G7–G8 and G7–H7 get a cross: this 3 already sees the loop in 3 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at G8. So G8–H8 gets a cross.",
      set: [[55,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 61
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[48,1],[102,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2],[94,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
