// Koburin, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjExLi4uLi4uLjIxLi4xLi4zLi4uLi4yLi4uLi4uLi4uMi4xLjIuMy4uLi4uLjIuLjEuLjAuLi4uMDEuMi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[56,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[1,2],[57,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[8,2],[65,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[58,2],[66,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[12,2],[61,2],[69,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[14,2],[72,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[19,2],[20,2],[70,2],[78,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[28,2],[80,2],[88,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 12
    { hint: "The loop never enters a numbered cell.",
      set: [[29,2],[30,2],[82,2],[90,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[31,2],[32,2],[84,2],[92,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[33,2],[34,2],[86,2],[94,2]] },
    // 15
    { hint: "The loop never enters a numbered cell.",
      set: [[39,2],[40,2],[93,2],[101,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[42,2],[96,2],[104,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 20
    { hint: "The loop never enters a numbered cell.",
      set: [[44,2],[45,2],[99,2],[107,2]] },
    // 21
    { hint: "The loop never enters a numbered cell.",
      set: [[50,2],[105,2]] },
    // 22
    { hint: "The loop never enters a numbered cell.",
      set: [[51,2],[52,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 24
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[3,1],[59,1]] },
    // 25
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[43,1],[98,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 27
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[15,2],[73,2]] },
    // 28
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[22,1],[81,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 32
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[16,1],[74,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 34
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[83,2],[91,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 37
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[24,1],[75,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[67,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 40
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[53,2],[108,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 42
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[54,1],[109,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 44
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[41,2],[102,2]] },
    // 45
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[48,1],[110,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 51
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[26,2],[27,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 54
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[25,1],[77,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 61
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[13,2],[62,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
