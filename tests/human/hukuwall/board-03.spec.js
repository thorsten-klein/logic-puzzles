// Hukuwall, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjYsImciOiIuLi4uLi5BLi4uQUFCQkJCLi4uQi4uQkIuLkEuLi4uLkJBLi4iLCJmIjoiMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The letters near B2 can not follow the rules with a line across at B2. So B2 is a line down.",
      set: [[7,2]] },
    // 2
    { hint: "The letters near A1 can not follow the rules with a line across at A1. So A1 is a line down.",
      set: [[0,2]] },
    // 3
    { hint: "The letters near B1 can not follow the rules with a line across at B1. So B1 is a line down.",
      set: [[1,2]] },
    // 4
    { hint: "The letters near A4 can not follow the rules with a line across at A4. So A4 is a line down.",
      set: [[18,2]] },
    // 5
    { hint: "The letters near A5 can not follow the rules with a line across at A5. So A5 is a line down.",
      set: [[24,2]] },
    // 6
    { hint: "The letters near A6 can not follow the rules with a line down at A6. So A6 is a line across.",
      set: [[30,1]] },
    // 7
    { hint: "The letters near B6 can not follow the rules with a line down at B6. So B6 is a line across.",
      set: [[31,1]] },
    // 8
    { hint: "Suppose E1 is a line down. Then:\nThe letters near D2 can not follow the rules with a line across at D2. So D2 is a line down.\nThe letters near E3 can not follow the rules with a line down at E3. So E3 is a line across.\nNow the letters near F3 can not be filled by the rules.\nSo E1 is not a line down.\nSo E1 is a line across.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose F1 is a line across. Then:\nThe letters near F3 can not follow the rules with a line across at F3. So F3 is a line down.\nThe letters near F5 can not follow the rules with a line across at F5. So F5 is a line down.\nNow the letters near F6 can not be filled by the rules.\nSo F1 is not a line across.\nSo F1 is a line down.",
      set: [[5,2]] },
    // 10
    { hint: "The letters near F3 can not follow the rules with a line down at F3. So F3 is a line across.",
      set: [[17,1]] },
    // 11
    { hint: "The letters near F5 can not follow the rules with a line across at F5. So F5 is a line down.",
      set: [[29,2]] },
    // 12
    { hint: "The letters near F6 can not follow the rules with a line across at F6. So F6 is a line down.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose C2 is a line across. Then:\nThe letters near D2 can not follow the rules with a line across at D2. So D2 is a line down.\nThe letters near E3 can not follow the rules with a line across at E3. So E3 is a line down.\nNow the letters near C4 can not be filled by the rules.\nSo C2 is not a line across.\nSo C2 is a line down.",
      set: [[8,2]] },
    // 14
    { hint: "Suppose C1 is a line across. Then:\nNow the letters near C4 can not be filled by the rules.\nSo C1 is not a line across.\nSo C1 is a line down.",
      set: [[2,2]] },
    // 15
    { hint: "The letters near C4 can not follow the rules with a line down at C4. So C4 is a line across.",
      set: [[20,1]] },
    // 16
    { hint: "Suppose D2 is a line down. Then:\nThe letters near E3 can not follow the rules with a line across at E3. So E3 is a line down.\nThe letters near D4 can not follow the rules with a line across at D4. So D4 is a line down.\nNow the letters near B5 can not be filled by the rules.\nSo D2 is not a line down.\nSo D2 is a line across.",
      set: [[9,1]] },
    // 17
    { hint: "The letters near E3 can not follow the rules with a line down at E3. So E3 is a line across.",
      set: [[16,1]] },
    // 18
    { hint: "The letters near D4 can not follow the rules with a line down at D4. So D4 is a line across.",
      set: [[21,1]] },
    // 19
    { hint: "The letters near B5 can not follow the rules with a line down at B5. So B5 is a line across.",
      set: [[25,1]] },
    // 20
    { hint: "The letters near D5 can not follow the rules with a line across at D5. So D5 is a line down.",
      set: [[27,2]] },
    // 21
    { hint: "The letters near E5 can not follow the rules with a line down at E5. So E5 is a line across.",
      set: [[28,1]] },
    // 22
    { hint: "The letters near E6 can not follow the rules with a line across at E6. So E6 is a line down.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
