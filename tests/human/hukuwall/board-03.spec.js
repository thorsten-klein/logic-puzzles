// Hukuwall, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjYsImciOiIuLkEuLi5BQUFBQUEuLi5BLi4uLi5CQS4uLi5BLkEuQS4uLi4iLCJmIjoiMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMjAwMDAwMTAwMDIwIn19',
  steps: [
    // 1
    { hint: "The letters near D1 can not follow the rules with a line across at D1. So D1 is a line down.",
      set: [[3,2]] },
    // 2
    { hint: "The letters near B1 can not follow the rules with a line down at B1. So B1 is a line across.",
      set: [[1,1]] },
    // 3
    { hint: "The letters near A1 can not follow the rules with a line across at A1. So A1 is a line down.",
      set: [[0,2]] },
    // 4
    { hint: "The letters near A3 can not follow the rules with a line down at A3. So A3 is a line across.",
      set: [[12,1]] },
    // 5
    { hint: "The letters near B3 can not follow the rules with a line across at B3. So B3 is a line down.",
      set: [[13,2]] },
    // 6
    { hint: "The letters near C3 can not follow the rules with a line across at C3. So C3 is a line down.",
      set: [[14,2]] },
    // 7
    { hint: "The letters near E3 can not follow the rules with a line down at E3. So E3 is a line across.",
      set: [[16,1]] },
    // 8
    { hint: "The letters near E1 can not follow the rules with a line across at E1. So E1 is a line down.",
      set: [[4,2]] },
    // 9
    { hint: "The letters near F3 can not follow the rules with a line across at F3. So F3 is a line down.",
      set: [[17,2]] },
    // 10
    { hint: "The letters near F1 can not follow the rules with a line down at F1. So F1 is a line across.",
      set: [[5,1]] },
    // 11
    { hint: "The letters near B4 can not follow the rules with a line down at B4. So B4 is a line across.",
      set: [[19,1]] },
    // 12
    { hint: "The letters near C4 can not follow the rules with a line down at C4. So C4 is a line across.",
      set: [[20,1]] },
    // 13
    { hint: "The letters near F4 can not follow the rules with a line down at F4. So F4 is a line across.",
      set: [[23,1]] },
    // 14
    { hint: "The letters near B5 can not follow the rules with a line down at B5. So B5 is a line across.",
      set: [[25,1]] },
    // 15
    { hint: "The letters near C5 can not follow the rules with a line across at C5. So C5 is a line down.",
      set: [[26,2]] },
    // 16
    { hint: "The letters near E5 can not follow the rules with a line down at E5. So E5 is a line across.",
      set: [[28,1]] },
    // 17
    { hint: "The letters near C6 can not follow the rules with a line across at C6. So C6 is a line down.",
      set: [[32,2]] },
    // 18
    { hint: "The letters near D6 can not follow the rules with a line down at D6. So D6 is a line across.",
      set: [[33,1]] },
    // 19
    { hint: "The letters near F6 can not follow the rules with a line down at F6. So F6 is a line across.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
