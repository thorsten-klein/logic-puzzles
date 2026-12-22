// Hukuwall, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjQsImciOiIuLkEuQS5BLkIuLkIuLkMuIiwiZiI6IjAwMDEwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a line across. Then:\n(1 steps before)\nThe letters near D2 can not follow the rules with a line across at D2. So D2 is a line down.\nThe letters near C3 can not follow the rules with a line down at C3. So C3 is a line across.\nThe letters near D4 can not follow the rules with a line down at D4. So D4 is a line across.\nThe letters near B1 can not follow the rules with a line across at B1. So B1 is a line down.\nThe letters near B3 can not follow the rules with a line down at B3. So B3 is a line across.\nThe letters near A4 can not follow the rules with a line across at A4. So A4 is a line down.\nNow the letters near B4 can not be filled by the rules.\nSo A1 is not a line across.\nSo A1 is a line down.",
      set: [[0,2]] },
    // 2
    { hint: "The letters near B1 can not follow the rules with a line across at B1. So B1 is a line down.",
      set: [[1,2]] },
    // 3
    { hint: "The letters near B2 can not follow the rules with a line across at B2. So B2 is a line down.",
      set: [[5,2]] },
    // 4
    { hint: "Suppose D2 is a line down. Then:\nThe letters near C3 can not follow the rules with a line across at C3. So C3 is a line down.\nNow the letters near D4 can not be filled by the rules.\nSo D2 is not a line down.\nSo D2 is a line across.",
      set: [[7,1]] },
    // 5
    { hint: "The letters near C3 can not follow the rules with a line down at C3. So C3 is a line across.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose B3 is a line down. Then:\nNow the letters near A4 can not be filled by the rules.\nSo B3 is not a line down.\nSo B3 is a line across.",
      set: [[9,1]] },
    // 7
    { hint: "Suppose A4 is a line down. Then:\nThe letters near D4 can not follow the rules with a line across at D4. So D4 is a line down.\nNow the letters near B4 can not be filled by the rules.\nSo A4 is not a line down.\nSo A4 is a line across.",
      set: [[12,1]] },
    // 8
    { hint: "The letters near D4 can not follow the rules with a line down at D4. So D4 is a line across.",
      set: [[15,1]] },
    // 9
    { hint: "The letters near B4 can not follow the rules with a line down at B4. So B4 is a line across.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
