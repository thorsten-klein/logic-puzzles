// Hukuwall, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjcsImciOiIuQUEuLi4uLi5BQkFBLkEuLi4uQS4uLi4uLkJCQS4uQkEuQi4uQUEuLi4uLi5CLi4uIiwiZiI6IjAwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The letters near A1 can not follow the rules with a line down at A1. So A1 is a line across.",
      set: [[0,1]] },
    // 2
    { hint: "The letters near D1 can not follow the rules with a line down at D1. So D1 is a line across.",
      set: [[3,1]] },
    // 3
    { hint: "The letters near E1 can not follow the rules with a line across at E1. So E1 is a line down.",
      set: [[4,2]] },
    // 4
    { hint: "The letters near A2 can not follow the rules with a line across at A2. So A2 is a line down.",
      set: [[7,2]] },
    // 5
    { hint: "The letters near B3 can not follow the rules with a line across at B3. So B3 is a line down.",
      set: [[15,2]] },
    // 6
    { hint: "The letters near C3 can not follow the rules with a line down at C3. So C3 is a line across.",
      set: [[16,1]] },
    // 7
    { hint: "The letters near D3 can not follow the rules with a line across at D3. So D3 is a line down.",
      set: [[17,2]] },
    // 8
    { hint: "The letters near E3 can not follow the rules with a line down at E3. So E3 is a line across.",
      set: [[18,1]] },
    // 9
    { hint: "The letters near G3 can not follow the rules with a line across at G3. So G3 is a line down.",
      set: [[20,2]] },
    // 10
    { hint: "The letters near G2 can not follow the rules with a line across at G2. So G2 is a line down.",
      set: [[13,2]] },
    // 11
    { hint: "The letters near F1 can not follow the rules with a line across at F1. So F1 is a line down.",
      set: [[5,2]] },
    // 12
    { hint: "The letters near A4 can not follow the rules with a line down at A4. So A4 is a line across.",
      set: [[21,1]] },
    // 13
    { hint: "The letters near D4 can not follow the rules with a line across at D4. So D4 is a line down.",
      set: [[24,2]] },
    // 14
    { hint: "The letters near G1 can not follow the rules with a line down at G1. So G1 is a line across.",
      set: [[6,1]] },
    // 15
    { hint: "The letters near C5 can not follow the rules with a line across at C5. So C5 is a line down.",
      set: [[30,2]] },
    // 16
    { hint: "The letters near C4 can not follow the rules with a line down at C4. So C4 is a line across.",
      set: [[23,1]] },
    // 17
    { hint: "The letters near B6 can not follow the rules with a line across at B6. So B6 is a line down.",
      set: [[36,2]] },
    // 18
    { hint: "The letters near E6 can not follow the rules with a line down at E6. So E6 is a line across.",
      set: [[39,1]] },
    // 19
    { hint: "The letters near F6 can not follow the rules with a line across at F6. So F6 is a line down.",
      set: [[40,2]] },
    // 20
    { hint: "The letters near C7 can not follow the rules with a line down at C7. So C7 is a line across.",
      set: [[44,1]] },
    // 21
    { hint: "Suppose E4 is a line across. Then:\nNow the letters near F5 can not be filled by the rules.\nSo E4 is not a line across.\nSo E4 is a line down.",
      set: [[25,2]] },
    // 22
    { hint: "The letters near F5 can not follow the rules with a line across at F5. So F5 is a line down.",
      set: [[33,2]] },
    // 23
    { hint: "The letters near G6 can not follow the rules with a line across at G6. So G6 is a line down.",
      set: [[41,2]] },
    // 24
    { hint: "The letters near F7 can not follow the rules with a line down at F7. So F7 is a line across.",
      set: [[47,1]] },
    // 25
    { hint: "The letters near E7 can not follow the rules with a line across at E7. So E7 is a line down.",
      set: [[46,2]] },
    // 26
    { hint: "The letters near B7 can not follow the rules with a line down at B7. So B7 is a line across.",
      set: [[43,1]] },
    // 27
    { hint: "The letters near A7 can not follow the rules with a line across at A7. So A7 is a line down.",
      set: [[42,2]] },
    // 28
    { hint: "The letters near A6 can not follow the rules with a line down at A6. So A6 is a line across.",
      set: [[35,1]] },
    // 29
    { hint: "The letters near B5 can not follow the rules with a line down at B5. So B5 is a line across.",
      set: [[29,1]] },
    // 30
    { hint: "The letters near G7 can not follow the rules with a line across at G7. So G7 is a line down.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
