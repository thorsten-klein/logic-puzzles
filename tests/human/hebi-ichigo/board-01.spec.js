// Hebi-Ichigo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjUsImciOiIuMS4zLi5sMS4uIy4uIyMuIy4uLmw1Li4uLi4ifX0',
  steps: [
    // 1
    { hint: "The clue 1←︎ at B2 can not follow the rules with 5 or empty at A2. So A2 is 1.",
      set: [[5,1]] },
    // 2
    { hint: "The cells next to B1 can not follow the rules with 1, 3, 4, 5 or empty at C1. So C1 is 2.",
      set: [[2,2]] },
    // 3
    { hint: "The cells next to A2 can not follow the rules with 1, 3, 4, 5 or empty at A3. So A3 is 2.",
      set: [[10,2]] },
    // 4
    { hint: "The cells next to A3 can not follow the rules with 1, 2, 4, 5 or empty at B3. So B3 is 3.",
      set: [[11,3]] },
    // 5
    { hint: "The cells next to B3 can not follow the rules with 1, 2, 3, 5 or empty at B4. So B4 is 4.",
      set: [[16,4]] },
    // 6
    { hint: "The cells next to D1 can not follow the rules with empty at D2. So D2 is 4.",
      set: [[8,4]] },
    // 7
    { hint: "The cells next to D2 can not follow the rules with empty at C2. So C2 is 5.",
      set: [[7,5]] },
    // 8
    { hint: "The clue 5←︎ at E4 can not follow the rules with 1 or empty at C4. So C4 is 5.",
      set: [[17,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
