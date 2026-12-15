// Koburin, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwLi4uLi4uMS4uMDEuMi4uLi4uLi4uLjExLi4uLjEuMTAxLjEuMS4uMjAuLjExLjMuMy4uMS4uLjMuMi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[56,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[1,2],[57,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[64,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[10,2],[59,2],[67,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[60,2],[68,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[12,2],[13,2],[62,2],[70,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[21,2],[72,2],[80,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[22,2],[73,2],[81,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[26,2],[27,2],[78,2],[86,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[28,2],[88,2]] },
    // 12
    { hint: "The loop never enters a numbered cell.",
      set: [[29,2],[89,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[30,2],[82,2],[90,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[31,2],[32,2],[84,2],[92,2]] },
    // 15
    { hint: "The loop never enters a numbered cell.",
      set: [[33,2],[34,2],[94,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[35,2],[36,2],[97,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[37,2],[98,2]] },
    // 19
    { hint: "The loop never enters a numbered cell.",
      set: [[39,2],[40,2],[93,2],[101,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 21
    { hint: "The loop never enters a numbered cell.",
      set: [[41,2],[102,2]] },
    // 22
    { hint: "The loop never enters a numbered cell.",
      set: [[42,2],[104,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 24
    { hint: "The loop never enters a numbered cell.",
      set: [[43,2],[44,2],[106,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 28
    { hint: "The loop never enters a numbered cell.",
      set: [[46,2],[47,2],[109,2]] },
    // 29
    { hint: "The loop never enters a numbered cell.",
      set: [[52,2],[107,2]] },
    // 30
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[15,1],[65,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 32
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[25,1],[77,1]] },
    // 33
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[2,1],[58,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 37
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[23,2],[74,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 39
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[83,1],[91,1]] },
    // 40
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[38,1],[100,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 46
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[87,1],[95,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 49
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[19,2],[20,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 57
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[48,2],[110,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[75,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
