// Hebi-Ichigo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjUsImciOiIuLi4uLi4udTIuLi4uLi4uLnUydTMuLi4uIy4uIiwicHJlc2V0IjoiMDEwMDAwMDAwMDAwMDAwMDAwNTAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The clue 2↑︎ at C2 can not follow the rules with 1, 3, 4, 5 or empty at C1. So C1 is 2.",
      set: [[2,2]] },
    // 2
    { hint: "The cells next to C1 can not follow the rules with 1, 2, 4, 5 or empty at D1. So D1 is 3.",
      set: [[3,3]] },
    // 3
    { hint: "The clue 3↑︎ at C4 can not follow the rules with 1, 2, 4, 5 or empty at C3. So C3 is 3.",
      set: [[12,3]] },
    // 4
    { hint: "The cells next to B1 can not follow the rules with 1, 2, 3 or 5 at B2. B2 is 4 or empty.\nThe clue 2↑︎ at B4 can not follow the rules with 1, 3, 4, 5 or empty at B3. So B3 is 2.",
      set: [[11,2]] },
    // 5
    { hint: "The cells next to C3 can not follow the rules with 1, 2, 3, 5 or empty at D3. So D3 is 4.",
      set: [[13,4]] },
    // 6
    { hint: "The cells next to B1 can not follow the rules with 1, 2, 3 or 5 at B2. B2 is 4 or empty.\nThe cells next to B3 can not follow the rules with 4 at B2. So B2 is empty.\nThe cells next to B3 can not follow the rules with 2, 3, 4, 5 or empty at A3. So A3 is 1.",
      set: [[10,1]] },
    // 7
    { hint: "The cells next to D2 can not follow the rules with 1, 2, 3, 4 or 5 at D2. So D2 is empty.\nThe cells next to D1 can not follow the rules with 1, 2, 3, 5 or empty at E1. So E1 is 4.",
      set: [[4,4]] },
    // 8
    { hint: "The cells next to E1 can not follow the rules with 1, 2, 3, 4 or empty at E2. So E2 is 5.",
      set: [[9,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
