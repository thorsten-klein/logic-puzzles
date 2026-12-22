// Hukuwall, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjYsImciOiIuLi5BQi5DLkIuQi4uLkIuLkIuLkJCLkIuLkRELi4uLi5ELi4iLCJmIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxIn19',
  steps: [
    // 1
    { hint: "The letters near F1 can not follow the rules with a line down at F1. So F1 is a line across.",
      set: [[5,1]] },
    // 2
    { hint: "The letters near B4 can not follow the rules with a line down at B4. So B4 is a line across.",
      set: [[19,1]] },
    // 3
    { hint: "The letters near A4 can not follow the rules with a line across at A4. So A4 is a line down.",
      set: [[18,2]] },
    // 4
    { hint: "The letters near E5 can not follow the rules with a line down at E5. So E5 is a line across.",
      set: [[28,1]] },
    // 5
    { hint: "The letters near F5 can not follow the rules with a line down at F5. So F5 is a line across.",
      set: [[29,1]] },
    // 6
    { hint: "The letters near E4 can not follow the rules with a line down at E4. So E4 is a line across.",
      set: [[22,1]] },
    // 7
    { hint: "The letters near D3 can not follow the rules with a line down at D3. So D3 is a line across.",
      set: [[15,1]] },
    // 8
    { hint: "The letters near B3 can not follow the rules with a line across at B3. So B3 is a line down.",
      set: [[13,2]] },
    // 9
    { hint: "The letters near E3 can not follow the rules with a line across at E3. So E3 is a line down.",
      set: [[16,2]] },
    // 10
    { hint: "The letters near D2 can not follow the rules with a line across at D2. So D2 is a line down.",
      set: [[9,2]] },
    // 11
    { hint: "The letters near C1 can not follow the rules with a line down at C1. So C1 is a line across.",
      set: [[2,1]] },
    // 12
    { hint: "The letters near B1 can not follow the rules with a line down at B1. So B1 is a line across.",
      set: [[1,1]] },
    // 13
    { hint: "The letters near B2 can not follow the rules with a line down at B2. So B2 is a line across.",
      set: [[7,1]] },
    // 14
    { hint: "The letters near A1 can not follow the rules with a line down at A1. So A1 is a line across.",
      set: [[0,1]] },
    // 15
    { hint: "The letters near F2 can not follow the rules with a line across at F2. So F2 is a line down.",
      set: [[11,2]] },
    // 16
    { hint: "The letters near A3 can not follow the rules with a line across at A3. So A3 is a line down.",
      set: [[12,2]] },
    // 17
    { hint: "Suppose B5 is a line down. Then:\nNow the letters near C6 can not be filled by the rules.\nSo B5 is not a line down.\nSo B5 is a line across.",
      set: [[25,1]] },
    // 18
    { hint: "Suppose A5 is a line down. Then:\nThe letters near A6 can not follow the rules with a line across at A6. So A6 is a line down.\nNow the letters near C6 can not be filled by the rules.\nSo A5 is not a line down.\nSo A5 is a line across.",
      set: [[24,1]] },
    // 19
    { hint: "The letters near C6 can not follow the rules with a line down at C6. So C6 is a line across.",
      set: [[32,1]] },
    // 20
    { hint: "The letters near E6 can not follow the rules with a line across at E6. So E6 is a line down.",
      set: [[34,2]] },
    // 21
    { hint: "The letters near B6 can not follow the rules with a line down at B6. So B6 is a line across.",
      set: [[31,1]] },
    // 22
    { hint: "The letters near A6 can not follow the rules with a line across at A6. So A6 is a line down.",
      set: [[30,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
