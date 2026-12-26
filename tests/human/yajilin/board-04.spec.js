// Yajilin, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6ImQycjEuLi4uLi4uLi4uLi4uLnIycjIuLi4ubDIuLi4udTFsMHUxLi51MWQxZDEuLi4uLi4uLi4ucjEuLmwyLi4uLi4udTEuLi4udTF1MS4uLi4uLi4uLi4uLi4uLi4uLi4uLi5kMWQwLi4uLi4uLi51MnIyLi5yMXUxdTEuLmwyIiwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[56,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[1,2],[57,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[8,2],[65,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[9,2],[58,2],[66,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 7
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[3,1],[59,1]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[11,2],[12,2],[61,2],[69,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[72,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[73,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[16,2],[74,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[17,2],[18,2],[68,2],[76,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[19,2],[77,2]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[70,2],[78,2]] },
    // 16
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[28,1],[88,1]] },
    // 17
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[22,1],[81,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[89,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[84,2]] },
    // 20
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[27,2],[86,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 22
    { hint: "The loop never passes through an arrow cell.",
      set: [[30,2],[82,2],[90,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[32,2],[33,2],[93,2]] },
    // 25
    { hint: "The loop never passes through an arrow cell.",
      set: [[34,2],[94,2]] },
    // 26
    { hint: "The loop never passes through an arrow cell.",
      set: [[43,2],[44,2],[98,2],[106,2]] },
    // 27
    { hint: "The loop never passes through an arrow cell.",
      set: [[45,2],[99,2],[107,2]] },
    // 28
    { hint: "The loop never passes through an arrow cell.",
      set: [[49,2],[104,2]] },
    // 29
    { hint: "The loop never passes through an arrow cell.",
      set: [[50,2],[105,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 32
    { hint: "The loop never passes through an arrow cell.",
      set: [[53,2],[108,2]] },
    // 33
    { hint: "The loop never passes through an arrow cell.",
      set: [[54,2],[109,2]] },
    // 34
    { hint: "The loop never passes through an arrow cell.",
      set: [[55,2],[111,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 36
    { hint: "This arrow already sees its 2 black cells. The other cells that way are on the loop.",
      set: [[42,1],[96,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 41
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[4,1],[5,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 47
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[6,1],[63,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 54
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[46,1],[100,1]] },
    // 55
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[31,1],[92,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 59
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[40,1],[101,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 61
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[48,1],[102,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 63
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
