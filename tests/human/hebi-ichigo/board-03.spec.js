// Hebi-Ichigo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjcsImciOiIuLi4uLi4uLmQ0dTUjLmw0ZDIuLi4jLiMuLi4jLi4uLi4uLi4uLi4uLi4uLnUzLiN1NS4uLi4uIn19',
  steps: [
    // 1
    { hint: "The clue 5↑︎ at C2 can not follow the rules with 1, 2, 3, 4 or empty at C1. So C1 is 5.",
      set: [[2,5]] },
    // 2
    { hint: "The clue 4←︎ at F2 can not follow the rules with 1, 2, 3, 5 or empty at E2. So E2 is 4.",
      set: [[11,4]] },
    // 3
    { hint: "The clue 3↑︎ at F6 can not follow the rules with empty at F5. So F5 is 3.",
      set: [[33,3]] },
    // 4
    { hint: "The cells next to F5 can not follow the rules with 2 or empty at E5. So E5 is 4.",
      set: [[32,4]] },
    // 5
    { hint: "The cells next to E3 can not follow the rules with 3 at E3. So E3 is 5.",
      set: [[18,5]] },
    // 6
    { hint: "The cells next to E2 can not follow the rules with 1, 5 or empty at E1. So E1 is 3.",
      set: [[4,3]] },
    // 7
    { hint: "The cells next to E1 can not follow the rules with 1, 3, 4, 5 or empty at F1. So F1 is 2.",
      set: [[5,2]] },
    // 8
    { hint: "The cells next to F1 can not follow the rules with 2, 3, 4, 5 or empty at G1. So G1 is 1.",
      set: [[6,1]] },
    // 9
    { hint: "The cells next to C1 can not follow the rules with empty at B1. So B1 is 4.",
      set: [[1,4]] },
    // 10
    { hint: "The cells next to B1 can not follow the rules with 1, 5 or empty at A1. So A1 is 3.",
      set: [[0,3]] },
    // 11
    { hint: "The cells next to A1 can not follow the rules with 1, 3, 4, 5 or empty at A2. So A2 is 2.",
      set: [[7,2]] },
    // 12
    { hint: "The cells next to A2 can not follow the rules with 2, 3, 4, 5 or empty at A3. So A3 is 1.",
      set: [[14,1]] },
    // 13
    { hint: "The cells next to F5 can not follow the rules with empty at G5. So G5 is 2.",
      set: [[34,2]] },
    // 14
    { hint: "The cells next to G5 can not follow the rules with 5 or empty at G6. So G6 is 1.",
      set: [[41,1]] },
    // 15
    { hint: "Suppose B3 is 4. Then:\nThe cells next to B3 can not follow the rules with 1, 5 or empty at B4. So B4 is 3.\nThe cells next to B3 can not follow the rules with empty at C3. So C3 is 5.\nThe cells next to B4 can not follow the rules with 1, 4, 5 or empty at B5. So B5 is 2.\nThe cells next to B5 can not follow the rules with 2, 3, 4, 5 or empty at C5. So C5 is 1.\nThe cells next to C5 can not follow the rules with 1, 2, 3 or 5 at C6. C6 is 4 or empty.\nThe cells next to C5 can not follow the rules with 1 or 5 at D5. So D5 is empty.\nNow the view of a head at C5 (looking right) can not be filled by the rules.\nSo B3 is not 4.\nThe clue 4↓︎ at B2 can not follow the rules with 1, 2, 5 or empty at B5. So B5 is 4.",
      set: [[29,4]] },
    // 16
    { hint: "The clue 5↑︎ at B7 can not follow the rules with 1, 3 or empty at B6. So B6 is 5.",
      set: [[36,5]] },
    // 17
    { hint: "The cells next to B5 can not follow the rules with 1, 2, 4, 5 or empty at C5. So C5 is 3.",
      set: [[30,3]] },
    // 18
    { hint: "The cells next to E5 can not follow the rules with 1, 2, 3, 4 or empty at E6. So E6 is 5.",
      set: [[39,5]] },
    // 19
    { hint: "The cells next to C5 can not follow the rules with empty at C6. So C6 is 2.",
      set: [[37,2]] },
    // 20
    { hint: "The cells next to C6 can not follow the rules with 5 or empty at C7. So C7 is 1.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
