// Hebi-Ichigo, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjgsImciOiIuLi4uLi4uLi4udTEuIy4uLi4uLiMuLmQzIy4uLi5kNS4uLnIyLi4uLi5sNC5kMSMuLi4ubDUuLiMuLi4uIy4uLi4uLiMuLiIsInByZXNldCI6IjAwMDIwMDAwMDAwMDAwMDAwMDAwMDUwMDAwMDAwNDAwMDIwNDAwMDAwMDA1MDAwMDAwMDAwMDAwMTAwNDAwMDAifX0',
  steps: [
    // 1
    { hint: "The clue 1↑︎ at C2 can not follow the rules with 2, 3, 4, 5 or empty at C1. So C1 is 1.",
      set: [[2,1]] },
    // 2
    { hint: "The clue 3↓︎ at G3 can not follow the rules with 1, 2, 4, 5 or empty at G4. So G4 is 3.",
      set: [[30,3]] },
    // 3
    { hint: "The cells next to G4 can not follow the rules with 1, 3, 4, 5 or empty at H4. So H4 is 2.",
      set: [[31,2]] },
    // 4
    { hint: "The cells next to H4 can not follow the rules with 2, 3, 4, 5 or empty at H5. So H5 is 1.",
      set: [[39,1]] },
    // 5
    { hint: "The cells next to B5 can not follow the rules with 2, 4, 5 or empty at B4. B4 is 1 or 3.\nThe cells next to B5 can not follow the rules with 2, 4, 5 or empty at C5. C5 is 1 or 3.\nThe view of a head at C5 (looking right) can not follow the rules with 1 at C5. So C5 is 3.",
      set: [[34,3]] },
    // 6
    { hint: "The cells next to B5 can not follow the rules with 2, 3, 4, 5 or empty at B4. So B4 is 1.",
      set: [[25,1]] },
    // 7
    { hint: "The clue 1↓︎ at A6 can not follow the rules with 2, 3, 4 or 5 at A7. A7 is 1 or empty.\nThe cells next to A8 can not follow the rules with 1 at A7. So A7 is empty.\nThe cells next to A8 can not follow the rules with 1, 3, 4, 5 or empty at B8. So B8 is 2.",
      set: [[57,2]] },
    // 8
    { hint: "The cells next to B8 can not follow the rules with 1, 2, 4, 5 or empty at C8. So C8 is 3.",
      set: [[58,3]] },
    // 9
    { hint: "The cells next to D6 can not follow the rules with 1, 3, 4 or 5 at D7. D7 is 2 or empty.\nThe cells next to D8 can not follow the rules with 2 at D7. So D7 is empty.\nThe cells next to D8 can not follow the rules with 1, 2, 3, 4 or empty at E8. So E8 is 5.",
      set: [[60,5]] },
    // 10
    { hint: "The cells next to D2 can not follow the rules with 2, 3, 4 or 5 at D2. D2 is 1 or empty.\nThe cells next to D1 can not follow the rules with 1 at D2. So D2 is empty.\nThe cells next to D1 can not follow the rules with 1, 2, 4, 5 or empty at E1. So E1 is 3.",
      set: [[4,3]] },
    // 11
    { hint: "The cells next to E1 can not follow the rules with 1, 2, 3, 5 or empty at F1. So F1 is 4.",
      set: [[5,4]] },
    // 12
    { hint: "The cells next to F2 can not follow the rules with 1, 2, 3, 4 or 5 at F2. So F2 is empty.\nThe cells next to F1 can not follow the rules with 1, 2, 3, 4 or empty at G1. So G1 is 5.",
      set: [[6,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
