// Hebi-Ichigo, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjcsImciOiI1Li5yNS4uIyMuI3IyLi4uLi4uLi4uLi4uIy4uLi5yNS4uLi4uLi4uIyMuZDEuIy4uLmw1Li4ifX0',
  steps: [
    // 1
    { hint: "The cells next to A1 can not follow the rules with 1, 2, 3, 5 or empty at B1. So B1 is 4.",
      set: [[1,4]] },
    // 2
    { hint: "The clue 1↓︎ at F6 can not follow the rules with 2, 3, 4, 5 or empty at F7. So F7 is 1.",
      set: [[47,1]] },
    // 3
    { hint: "The cells next to F7 can not follow the rules with 1, 3, 4, 5 or empty at G7. So G7 is 2.",
      set: [[48,2]] },
    // 4
    { hint: "The cells next to G7 can not follow the rules with 1, 5 or empty at G6. So G6 is 3.",
      set: [[41,3]] },
    // 5
    { hint: "The cells next to G6 can not follow the rules with 2 or empty at G5. So G5 is 4.",
      set: [[34,4]] },
    // 6
    { hint: "The cells next to B1 can not follow the rules with 1 or empty at B2. So B2 is 3.",
      set: [[8,3]] },
    // 7
    { hint: "The cells next to B2 can not follow the rules with 1, 3, 4, 5 or empty at B3. So B3 is 2.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose E1 is empty. Then:\nThe clue 5→︎ at D1 can not follow the rules with 1, 4 or empty at F1. So F1 is 5.\nThe cells next to F1 can not follow the rules with 1, 2, 3, 5 or empty at F2. So F2 is 4.\nThe clue 2→︎ at D2 can not follow the rules with empty at E2. So E2 is 2.\nNow the cells next to E2 can not be filled by the rules.\nSo E1 is not empty.\nSo E1 is 5.",
      set: [[4,5]] },
    // 9
    { hint: "The cells next to E1 can not follow the rules with empty at F1. So F1 is 4.",
      set: [[5,4]] },
    // 10
    { hint: "The cells next to F1 can not follow the rules with 1, 2, 4, 5 or empty at F2. So F2 is 3.",
      set: [[12,3]] },
    // 11
    { hint: "The clue 2→︎ at D2 can not follow the rules with empty at E2. So E2 is 2.",
      set: [[11,2]] },
    // 12
    { hint: "The cells next to E2 can not follow the rules with 2, 3, 4, 5 or empty at E3. So E3 is 1.",
      set: [[18,1]] },
    // 13
    { hint: "Suppose A3 is empty. Then:\n(3 steps before)\nThe view of a head at B4 (looking down) can not follow the rules with 1, 3 or 5 at B7. So B7 is empty.\nThe clue 5→︎ at A5 can not follow the rules with 1 at C5. C5 is 5 or empty.\nThe cells next to D5 can not follow the rules with 2 at D5. D5 is 4 or empty.\nThe cells next to A6 can not follow the rules with 1 or 5 at A6. So A6 is empty.\nThe cells next to C7 can not follow the rules with 4 at C7. So C7 is empty.\nThe cells next to D7 can not follow the rules with 5 at D7. So D7 is empty.\nNow the clue 5←︎ at E7 can not be filled by the rules.\nSo A3 is not empty.\nSo A3 is 1.",
      set: [[14,1]] },
    // 14
    { hint: "Suppose G4 is 5. Then:\nThe cells next to G5 can not follow the rules with 5 at F5. So F5 is empty.\nThe clue 5→︎ at A5 can not follow the rules with empty at B5. So B5 is 5.\nThe cells next to B5 can not follow the rules with 2 or empty at B6. So B6 is 4.\nThe cells next to A6 can not follow the rules with 1 at A6. A6 is 5 or empty.\nThe cells next to B6 can not follow the rules with 1, 5 or empty at B7. So B7 is 3.\nThe cells next to B6 can not follow the rules with 5 at A6. So A6 is empty.\nNow the cells next to B7 can not be filled by the rules.\nSo G4 is not 5.\nThe cells next to G5 can not follow the rules with empty at F5. So F5 is 5.",
      set: [[33,5]] },
    // 15
    { hint: "Suppose C7 is empty. Then:\nThe cells next to B7 can not follow the rules with 3 at B7. B7 is 1, 5 or empty.\nThe cells next to D7 can not follow the rules with 5 at D7. So D7 is empty.\nThe clue 5←︎ at E7 can not follow the rules with 1 or empty at B7. So B7 is 5.\nThe cells next to B6 can not follow the rules with 2 or 4 at B6. So B6 is empty.\nNow the cells next to B7 can not be filled by the rules.\nSo C7 is not empty.\nThe cells next to C7 can not follow the rules with 1, 5 or empty at B7. So B7 is 3.",
      set: [[43,3]] },
    // 16
    { hint: "The clue 5←︎ at E7 can not follow the rules with 1 at D7. So D7 is 5.",
      set: [[45,5]] },
    // 17
    { hint: "The cells next to C7 can not follow the rules with 2 at C7. So C7 is 4.",
      set: [[44,4]] },
    // 18
    { hint: "The cells next to B7 can not follow the rules with 4 or empty at B6. So B6 is 2.",
      set: [[36,2]] },
    // 19
    { hint: "The cells next to B6 can not follow the rules with empty at A6. So A6 is 1.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
