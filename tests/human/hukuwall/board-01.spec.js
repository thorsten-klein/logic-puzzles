// Hukuwall, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjQsImciOiIuQS4uLi4uQi5CQi4uQkIuIiwiZiI6IjAwMDAxMDAwMjAwMjAwMDAifX0',
  steps: [
    // 1
    { hint: "The letters near B2 can not follow the rules with a line across at B2. So B2 is a line down.",
      set: [[5,2]] },
    // 2
    { hint: "The letters near A1 can not follow the rules with a line across at A1. So A1 is a line down.",
      set: [[0,2]] },
    // 3
    { hint: "The letters near C1 can not follow the rules with a line down at C1. So C1 is a line across.",
      set: [[2,1]] },
    // 4
    { hint: "The letters near D1 can not follow the rules with a line down at D1. So D1 is a line across.",
      set: [[3,1]] },
    // 5
    { hint: "The letters near C2 can not follow the rules with a line across at C2. So C2 is a line down.",
      set: [[6,2]] },
    // 6
    { hint: "The letters near A4 can not follow the rules with a line down at A4. So A4 is a line across.",
      set: [[12,1]] },
    // 7
    { hint: "The letters near D4 can not follow the rules with a line down at D4. So D4 is a line across.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
