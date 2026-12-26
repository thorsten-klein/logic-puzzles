// Hukuwall, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjUsImciOiIuLkFCLkIuQkIuQy4uLkNCLi4uQi4uLi4uIiwiZiI6IjAwMDAwMDAwMDAwMDAwMDAxMDIwMDExMTAifX0',
  steps: [
    // 1
    { hint: "The letters near B1 can not follow the rules with a line down at B1. So B1 is a line across.",
      set: [[1,1]] },
    // 2
    { hint: "The letters near E1 can not follow the rules with a line down at E1. So E1 is a line across.",
      set: [[4,1]] },
    // 3
    { hint: "The letters near A1 can not follow the rules with a line down at A1. So A1 is a line across.",
      set: [[0,1]] },
    // 4
    { hint: "The letters near B2 can not follow the rules with a line down at B2. So B2 is a line across.",
      set: [[6,1]] },
    // 5
    { hint: "The letters near B3 can not follow the rules with a line down at B3. So B3 is a line across.",
      set: [[11,1]] },
    // 6
    { hint: "The letters near C3 can not follow the rules with a line down at C3. So C3 is a line across.",
      set: [[12,1]] },
    // 7
    { hint: "The letters near D3 can not follow the rules with a line down at D3. So D3 is a line across.",
      set: [[13,1]] },
    // 8
    { hint: "The letters near E2 can not follow the rules with a line down at E2. So E2 is a line across.",
      set: [[9,1]] },
    // 9
    { hint: "The letters near C4 can not follow the rules with a line across at C4. So C4 is a line down.",
      set: [[17,2]] },
    // 10
    { hint: "The letters near A5 can not follow the rules with a line down at A5. So A5 is a line across.",
      set: [[20,1]] },
    // 11
    { hint: "The letters near E5 can not follow the rules with a line across at E5. So E5 is a line down.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
