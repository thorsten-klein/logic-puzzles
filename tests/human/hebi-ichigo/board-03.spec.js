// Hebi-Ichigo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjcsImciOiIuLi4ucjQuLiMuLi5yMy4uLi4uLi4jLi4uLi4ubDQuLi4uLmw1Li51MS51Mi4uLiMudTIuLjEuLiIsInByZXNldCI6IjAwMDAwMDAwMDEwMDAwMDAyMDAwMDQwMDQwMDAwMDA1MDAwMDAwMDIwMDAwMDAwNDAifX0',
  steps: [
    // 1
    { hint: "The clue 1↑︎ at A6 can not follow the rules with 2, 3, 4, 5 or empty at A5. So A5 is 1.",
      set: [[28,1]] },
    // 2
    { hint: "The cells next to A5 can not follow the rules with 1, 3, 4, 5 or empty at B5. So B5 is 2.",
      set: [[29,2]] },
    // 3
    { hint: "The cells next to D5 can not follow the rules with 1, 3, 4 or 5 at D6. D6 is 2 or empty.\nThe cells next to E6 can not follow the rules with 2 at D6. So D6 is empty.\nThe cells next to E6 can not follow the rules with 1, 2, 4, 5 or empty at F6. So F6 is 3.",
      set: [[40,3]] },
    // 4
    { hint: "The cells next to F7 can not follow the rules with 1, 2, 3, 4 or empty at G7. So G7 is 5.",
      set: [[48,5]] },
    // 5
    { hint: "The clue 4→︎ at E1 can not follow the rules with 1, 2, 3 or 5 at F1. F1 is 4 or empty.\nThe cells next to G1 can not follow the rules with 2 or 4 at G1. G1 is 1, 3, 5 or empty.\nThe clue 4→︎ at E1 can not follow the rules with empty at F1. So F1 is 4.",
      set: [[5,4]] },
    // 6
    { hint: "The cells next to F1 can not follow the rules with 1, 2, 4 or empty at F2. F2 is 3 or 5.\nThe clue 3→︎ at E2 can not follow the rules with 5 at F2. So F2 is 3.",
      set: [[12,3]] },
    // 7
    { hint: "The cells next to F1 can not follow the rules with 1, 2, 3, 4 or empty at G1. So G1 is 5.",
      set: [[6,5]] },
    // 8
    { hint: "The cells next to F2 can not follow the rules with 1, 3, 4, 5 or empty at G2. So G2 is 2.",
      set: [[13,2]] },
    // 9
    { hint: "The cells next to G2 can not follow the rules with 2, 3, 4, 5 or empty at G3. So G3 is 1.",
      set: [[20,1]] },
    // 10
    { hint: "The cells next to B3 can not follow the rules with 2 or 4 at B3. B3 is 1, 3, 5 or empty.\nThe cells next to A4 can not follow the rules with 1, 2, 4 or empty at A3. A3 is 3 or 5.\nThe cells next to A3 can not follow the rules with 3 at A3. So A3 is 5.",
      set: [[14,5]] },
    // 11
    { hint: "The cells next to A4 can not follow the rules with 1, 2, 4, 5 or empty at B4. So B4 is 3.",
      set: [[22,3]] },
    // 12
    { hint: "The cells next to B4 can not follow the rules with 1, 2, 3, 4 or 5 at B3. So B3 is empty.\nThe cells next to B4 can not follow the rules with 1, 2, 3, 4 or 5 at C4. So C4 is empty.\nThe cells next to C3 can not follow the rules with 1, 2, 4, 5 or empty at D3. So D3 is 3.",
      set: [[17,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
