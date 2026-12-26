// Hukuwall, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hukuwall', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaHVrdXdhbGwiLCJkIjp7Im4iOjcsImciOiIuLkFBLi4uLi4uLi4uQi4uQi5BLkFCLi5BQ0EuLkEuLi5DLi5BLkEuLkEuQUQuLi4uIiwiZiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAxMDIwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The letters near E5 can not follow the rules with a line across at E5. So E5 is a line down.",
      set: [[32,2]] },
    // 2
    { hint: "The letters near F6 can not follow the rules with a line across at F6. So F6 is a line down.",
      set: [[40,2]] },
    // 3
    { hint: "The letters near A7 can not follow the rules with a line down at A7. So A7 is a line across.",
      set: [[42,1]] },
    // 4
    { hint: "The letters near B3 can not follow the rules with a line down at B3. So B3 is a line across.",
      set: [[15,1]] },
    // 5
    { hint: "The letters near C2 can not follow the rules with a line down at C2. So C2 is a line across.",
      set: [[9,1]] },
    // 6
    { hint: "The letters near B1 can not follow the rules with a line down at B1. So B1 is a line across.",
      set: [[1,1]] },
    // 7
    { hint: "The letters near A1 can not follow the rules with a line across at A1. So A1 is a line down.",
      set: [[0,2]] },
    // 8
    { hint: "The letters near D3 can not follow the rules with a line across at D3. So D3 is a line down.",
      set: [[17,2]] },
    // 9
    { hint: "The letters near D2 can not follow the rules with a line down at D2. So D2 is a line across.",
      set: [[10,1]] },
    // 10
    { hint: "The letters near E1 can not follow the rules with a line down at E1. So E1 is a line across.",
      set: [[4,1]] },
    // 11
    { hint: "The letters near F1 can not follow the rules with a line across at F1. So F1 is a line down.",
      set: [[5,2]] },
    // 12
    { hint: "The letters near C4 can not follow the rules with a line across at C4. So C4 is a line down.",
      set: [[23,2]] },
    // 13
    { hint: "The letters near G4 can not follow the rules with a line down at G4. So G4 is a line across.",
      set: [[27,1]] },
    // 14
    { hint: "The letters near F3 can not follow the rules with a line down at F3. So F3 is a line across.",
      set: [[19,1]] },
    // 15
    { hint: "The letters near E2 can not follow the rules with a line down at E2. So E2 is a line across.",
      set: [[11,1]] },
    // 16
    { hint: "The letters near A5 can not follow the rules with a line across at A5. So A5 is a line down.",
      set: [[28,2]] },
    // 17
    { hint: "The letters near C5 can not follow the rules with a line across at C5. So C5 is a line down.",
      set: [[30,2]] },
    // 18
    { hint: "The letters near D5 can not follow the rules with a line down at D5. So D5 is a line across.",
      set: [[31,1]] },
    // 19
    { hint: "The letters near C6 can not follow the rules with a line across at C6. So C6 is a line down.",
      set: [[37,2]] },
    // 20
    { hint: "The letters near G1 can not follow the rules with a line down at G1. So G1 is a line across.",
      set: [[6,1]] },
    // 21
    { hint: "The letters near B2 can not follow the rules with a line across at B2. So B2 is a line down.",
      set: [[8,2]] },
    // 22
    { hint: "The letters near A6 can not follow the rules with a line down at A6. So A6 is a line across.",
      set: [[35,1]] },
    // 23
    { hint: "The letters near A2 can not follow the rules with a line across at A2. So A2 is a line down.",
      set: [[7,2]] },
    // 24
    { hint: "The letters near E6 can not follow the rules with a line across at E6. So E6 is a line down.",
      set: [[39,2]] },
    // 25
    { hint: "The letters near D7 can not follow the rules with a line across at D7. So D7 is a line down.",
      set: [[45,2]] },
    // 26
    { hint: "The letters near E7 can not follow the rules with a line down at E7. So E7 is a line across.",
      set: [[46,1]] },
    // 27
    { hint: "The letters near F7 can not follow the rules with a line across at F7. So F7 is a line down.",
      set: [[47,2]] },
    // 28
    { hint: "The letters near G7 can not follow the rules with a line down at G7. So G7 is a line across.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
