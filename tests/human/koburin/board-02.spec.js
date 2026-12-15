// Koburin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uMS4uLi4uLi4xLi4wMi4wMS4xLi4wLi4xMS4uLjEuMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[35,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[11,2],[37,2],[43,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[13,2],[14,2],[40,2],[46,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[41,2],[47,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[15,2],[16,2],[49,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[17,2],[44,2],[50,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[18,2],[19,2],[52,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[20,2],[21,2],[55,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[23,2],[24,2],[58,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 15
    { hint: "The loop never enters a numbered cell.",
      set: [[27,2],[57,2]] },
    // 16
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[8,1],[34,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 18
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[42,1],[48,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 27
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[12,2],[38,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[33,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 31
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[6,1],[32,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
