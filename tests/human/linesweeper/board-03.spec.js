// Linesweeper, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uLi4uLi4uLjMuLi4uLi4uLi4uMy4uLi4uNS4uLi4uMS4uLi4uLi4uMS4uLi4uLi4uLi4uLjMuLi4uNC4yIn19',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[9,2],[10,2],[59,2],[67,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[19,2],[20,2],[70,2],[78,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[24,2],[25,2],[76,2],[84,2]] },
    // 4
    { hint: "The loop never passes through a numbered cell.",
      set: [[29,2],[30,2],[82,2],[90,2]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[37,2],[38,2],[91,2],[99,2]] },
    // 6
    { hint: "The loop never passes through a numbered cell.",
      set: [[49,2],[104,2]] },
    // 7
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[42,1],[96,1]] },
    // 8
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[50,1],[105,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[97,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[53,2],[54,2],[109,2]] },
    // 11
    { hint: "The loop never passes through a numbered cell.",
      set: [[55,2],[111,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 13
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[52,1],[108,1]] },
    // 14
    { hint: "This 1 already sees the loop in 1 cell. The loop avoids the other cells around it.",
      set: [[31,2],[32,2],[36,2],[39,2],[44,2],[45,2],[83,2],[92,2],[98,2],[100,2],[106,2],[107,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 17
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[48,1],[103,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 24
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[16,1],[17,1]] },
    // 25
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[1,2],[4,2],[8,2],[11,2],[58,2],[60,2],[66,2],[68,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 41
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[26,1],[86,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 43
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[33,1],[93,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[94,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 57
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[21,1],[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
