// Koburin, board 06 (size 7, Special rule: numbers also count diagonal neighbours), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLi4uLjEuMi4xLjEzMy4uMS4uMi4uLi4uLi4uLjIyLi4uLi4uMTIuMTAxMTEiLCJkIjoxfX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[8,2],[44,2],[51,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[10,2],[46,2],[53,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[48,2],[55,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[12,2],[13,2],[50,2],[57,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[14,2],[58,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[15,2],[52,2],[59,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[17,2],[62,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[19,2],[20,2],[65,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[28,2],[29,2],[68,2],[75,2]] },
    // 12
    { hint: "The loop never enters a numbered cell.",
      set: [[69,2],[76,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[35,2],[83,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[36,2],[77,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[37,2],[38,2],[79,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 19
    { hint: "The loop never enters a numbered cell.",
      set: [[39,2],[80,2]] },
    // 20
    { hint: "The loop never enters a numbered cell.",
      set: [[40,2],[81,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 23
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[4,1],[47,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 28
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[22,1],[61,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 31
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[33,1],[74,1]] },
    // 32
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[6,1],[43,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[0,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 37
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[18,2],[64,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 39
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[21,2],[66,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 42
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[26,1],[73,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 44
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[31,1],[72,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 46
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[24,1],[71,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
