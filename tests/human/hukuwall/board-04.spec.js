// Hukuwall, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjYsImciOiIuQUJDLi4uQS4uQUEuLi4uQy4uQS5BLkEuLi5DLkEuLi5BLi4iLCJmIjoiMDAwMDAwMDAwMDAwMjAwMDAwMTAwMDAwMDAwMDAwMjEwMDAwIiwicHJlc2V0IjoiMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The letters near A1 can not follow the rules with a line down at A1. So A1 is a line across.",
      set: [[0,1]] },
    // 2
    { hint: "The letters near C2 can not follow the rules with a line across at C2. So C2 is a line down.",
      set: [[8,2]] },
    // 3
    { hint: "The letters near D2 can not follow the rules with a line down at D2. So D2 is a line across.",
      set: [[9,1]] },
    // 4
    { hint: "The letters near F1 can not follow the rules with a line down at F1. So F1 is a line across.",
      set: [[5,1]] },
    // 5
    { hint: "The letters near B3 can not follow the rules with a line down at B3. So B3 is a line across.",
      set: [[13,1]] },
    // 6
    { hint: "The letters near A2 can not follow the rules with a line down at A2. So A2 is a line across.",
      set: [[6,1]] },
    // 7
    { hint: "The letters near C3 can not follow the rules with a line across at C3. So C3 is a line down.",
      set: [[14,2]] },
    // 8
    { hint: "The letters near F3 can not follow the rules with a line across at F3. So F3 is a line down.",
      set: [[17,2]] },
    // 9
    { hint: "The letters near C4 can not follow the rules with a line across at C4. So C4 is a line down.",
      set: [[20,2]] },
    // 10
    { hint: "The letters near E4 can not follow the rules with a line across at E4. So E4 is a line down.",
      set: [[22,2]] },
    // 11
    { hint: "The letters near D3 can not follow the rules with a line across at D3. So D3 is a line down.",
      set: [[15,2]] },
    // 12
    { hint: "The letters near B5 can not follow the rules with a line down at B5. So B5 is a line across.",
      set: [[25,1]] },
    // 13
    { hint: "The letters near E5 can not follow the rules with a line across at E5. So E5 is a line down.",
      set: [[28,2]] },
    // 14
    { hint: "The letters near C5 can not follow the rules with a line down at C5. So C5 is a line across.",
      set: [[26,1]] },
    // 15
    { hint: "The letters near A5 can not follow the rules with a line across at A5. So A5 is a line down.",
      set: [[24,2]] },
    // 16
    { hint: "The letters near C6 can not follow the rules with a line across at C6. So C6 is a line down.",
      set: [[32,2]] },
    // 17
    { hint: "The letters near E6 can not follow the rules with a line down at E6. So E6 is a line across.",
      set: [[34,1]] },
    // 18
    { hint: "The letters near F6 can not follow the rules with a line across at F6. So F6 is a line down.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
