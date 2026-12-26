// Koburin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMC4uLjEuLi4uMS4uLjEuLi4uLi4uLi4uLjIuLi4uLi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[30,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[1,2],[31,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[2,2],[32,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[5,2],[36,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[35,2],[41,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[12,2],[13,2],[39,2],[45,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[22,2],[23,2],[51,2],[57,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[29,2],[59,2]] },
    // 10
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[3,1],[34,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 12
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[6,2],[37,2]] },
    // 13
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[7,1],[38,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 16
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[10,1],[42,1]] },
    // 17
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[14,1],[47,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 19
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[17,2],[18,2]] },
    // 20
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[19,1],[52,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 26
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[21,2],[50,2],[56,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 28
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[16,1],[44,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[49,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 33
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[20,1],[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
