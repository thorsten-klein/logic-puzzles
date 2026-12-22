// Hukuwall, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjUsImciOiIuLkFBLkEuQS5BLi4uQi5DLi4uLi5BRC4uIiwiZiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The letters near B1 can not follow the rules with a line down at B1. So B1 is a line across.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose E1 is a line down. Then:\nThe letters near D2 can not follow the rules with a line across at D2. So D2 is a line down.\nNow the letters near E3 can not be filled by the rules.\nSo E1 is not a line down.\nSo E1 is a line across.",
      set: [[4,1]] },
    // 3
    { hint: "The letters near D2 can not follow the rules with a line down at D2. So D2 is a line across.",
      set: [[8,1]] },
    // 4
    { hint: "The letters near A1 can not follow the rules with a line across at A1. So A1 is a line down.",
      set: [[0,2]] },
    // 5
    { hint: "The letters near B2 can not follow the rules with a line across at B2. So B2 is a line down.",
      set: [[6,2]] },
    // 6
    { hint: "The letters near A3 can not follow the rules with a line down at A3. So A3 is a line across.",
      set: [[10,1]] },
    // 7
    { hint: "The letters near C3 can not follow the rules with a line down at C3. So C3 is a line across.",
      set: [[12,1]] },
    // 8
    { hint: "The letters near E3 can not follow the rules with a line down at E3. So E3 is a line across.",
      set: [[14,1]] },
    // 9
    { hint: "The letters near B3 can not follow the rules with a line down at B3. So B3 is a line across.",
      set: [[11,1]] },
    // 10
    { hint: "Suppose B4 is a line down. Then:\nNow the letters near A5 can not be filled by the rules.\nSo B4 is not a line down.\nSo B4 is a line across.",
      set: [[16,1]] },
    // 11
    { hint: "The letters near A5 can not follow the rules with a line down at A5. So A5 is a line across.",
      set: [[20,1]] },
    // 12
    { hint: "The letters near C4 can not follow the rules with a line down at C4. So C4 is a line across.",
      set: [[17,1]] },
    // 13
    { hint: "The letters near D5 can not follow the rules with a line down at D5. So D5 is a line across.",
      set: [[23,1]] },
    // 14
    { hint: "The letters near D4 can not follow the rules with a line down at D4. So D4 is a line across.",
      set: [[18,1]] },
    // 15
    { hint: "The letters near E4 can not follow the rules with a line across at E4. So E4 is a line down.",
      set: [[19,2]] },
    // 16
    { hint: "The letters near E5 can not follow the rules with a line down at E5. So E5 is a line across.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
