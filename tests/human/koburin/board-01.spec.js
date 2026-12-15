// Koburin, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIuMS4uLjIuLi4xMC4xLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[1,2],[2,2],[22,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[5,2],[26,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[8,2],[30,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[31,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[11,2],[28,2],[33,2]] },
    // 9
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[6,1],[27,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 11
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[3,1],[23,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 16
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[12,1],[35,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 18
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[14,2],[15,2],[38,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[36,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
