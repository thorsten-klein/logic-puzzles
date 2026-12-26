// Hebi-Ichigo, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjcsImciOiIuLi4uIy4uZDIuZDQuMiMuLi4uIy4jLi4uLi4uLi4uLi4jLi4jIy4uLi4jLi4ubDV1Mi4uIyIsInByZXNldCI6IjAwMDAwMDAwMDAwMDAwMjA0MDMwMDAwMDAwNTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The cells next to E2 can not follow the rules with 2, 3, 4, 5 or empty at D2. So D2 is 1.",
      set: [[10,1]] },
    // 2
    { hint: "The cells next to E3 can not follow the rules with 1, 2, 3, 5 or empty at E4. So E4 is 4.",
      set: [[25,4]] },
    // 3
    { hint: "The clue 2↑︎ at D7 can not follow the rules with 1, 3, 4, 5 or empty at D6. So D6 is 2.",
      set: [[38,2]] },
    // 4
    { hint: "The cells next to A3 can not follow the rules with 2, 4, 5 or empty at A4. A4 is 1 or 3.\nThe cells next to A3 can not follow the rules with 2, 4, 5 or empty at B3. B3 is 1 or 3.\nThe view of a head at B3 (looking right) can not follow the rules with 1 at B3. So B3 is 3.",
      set: [[15,3]] },
    // 5
    { hint: "The cells next to A3 can not follow the rules with 2, 3, 4, 5 or empty at A4. So A4 is 1.",
      set: [[21,1]] },
    // 6
    { hint: "The cells next to C3 can not follow the rules with 1, 2, 3, 4 or empty at C4. So C4 is 5.",
      set: [[23,5]] },
    // 7
    { hint: "The clue 5←︎ at C7 can not follow the rules with 1, 2, 3 or 4 at B7. B7 is 5 or empty.\nThe cells next to A7 can not follow the rules with 1, 2, 3, 4 or 5 at A7. So A7 is empty.\nThe clue 5←︎ at C7 can not follow the rules with empty at B7. So B7 is 5.",
      set: [[43,5]] },
    // 8
    { hint: "The cells next to A7 can not follow the rules with 1, 2, 3, 4 or 5 at A7. So A7 is empty.\nThe cells next to B7 can not follow the rules with 1, 2, 3, 5 or empty at B6. So B6 is 4.",
      set: [[36,4]] },
    // 9
    { hint: "The view of a head at C6 (looking left) can not follow the rules with 1 at C6. C6 is 2, 3, 4, 5 or empty.\nThe cells next to D6 can not follow the rules with 2, 4, 5 or empty at C6. So C6 is 3.",
      set: [[37,3]] },
    // 10
    { hint: "The cells next to D6 can not follow the rules with 2, 3, 4, 5 or empty at E6. So E6 is 1.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
