// Hebi-Ichigo, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjYsImciOiIucjQuLi4uLi4uIy4uLi4uLi4uLi4uZDU0LiMuLi4udTMudTIuLi5sNSIsInByZXNldCI6IjAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMzAyMDAwMDAwNDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The clue 4→︎ at B1 can not follow the rules with 1, 2, 3, 5 or empty at C1. So C1 is 4.",
      set: [[2,4]] },
    // 2
    { hint: "The cells next to D1 can not follow the rules with 1, 3, 4, 5 or empty at E1. So E1 is 2.",
      set: [[4,2]] },
    // 3
    { hint: "The cells next to C1 can not follow the rules with 1, 2, 3, 4 or empty at C2. So C2 is 5.",
      set: [[8,5]] },
    // 4
    { hint: "The cells next to F4 can not follow the rules with 1, 3, 4, 5 or empty at F3. So F3 is 2.",
      set: [[17,2]] },
    // 5
    { hint: "The cells next to B5 can not follow the rules with 2, 4, 5 or empty at B4. B4 is 1 or 3.\nThe cells next to B5 can not follow the rules with 2, 4, 5 or empty at C5. C5 is 1 or 3.\nThe cells next to C6 can not follow the rules with 1 at C5. So C5 is 3.",
      set: [[26,3]] },
    // 6
    { hint: "The cells next to B5 can not follow the rules with 2, 3, 4, 5 or empty at B4. So B4 is 1.",
      set: [[19,1]] },
    // 7
    { hint: "The cells next to C6 can not follow the rules with 1, 2, 3, 4 or empty at D6. So D6 is 5.",
      set: [[33,5]] },
    // 8
    { hint: "The view of a head at E2 (looking down) can not follow the rules with 1 at E2. E2 is 2, 3, 4, 5 or empty.\nThe cells next to E1 can not follow the rules with 2, 3 or 4 at E2. E2 is 5 or empty.\nThe cells next to E1 can not follow the rules with 2, 3, 4, 5 or empty at F1. So F1 is 1.",
      set: [[5,1]] },
    // 9
    { hint: "The cells next to F1 can not follow the rules with 1, 2, 3 or 5 at F2. F2 is 4 or empty.\nThe cells next to F3 can not follow the rules with 4 at F2. So F2 is empty.\nThe cells next to F3 can not follow the rules with 2, 3, 4, 5 or empty at E3. So E3 is 1.",
      set: [[16,1]] },
    // 10
    { hint: "The cells next to E4 can not follow the rules with 1, 2, 3, 4 or empty at E5. So E5 is 5.",
      set: [[28,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
