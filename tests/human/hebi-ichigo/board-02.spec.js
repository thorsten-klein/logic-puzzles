// Hebi-Ichigo, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjYsImciOiIuIy4uZDIuLi4uLi5sNTUudTAuLi4uLi4uLi4ucjEuLi4uLiMuIy51MyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is empty. Then:\nThe clue 5←︎ at F2 can not follow the rules with 1, 3 or empty at B2. So B2 is 5.\nThe cells next to B3 can not follow the rules with 2 or 4 at B3. So B3 is empty.\nThe cells next to D3 can not follow the rules with 4 at D3. D3 is 1, 3, 5 or empty.\nThe cells next to A2 can not follow the rules with 2 or 4 at A2. So A2 is empty.\nNow the cells next to B2 can not be filled by the rules.\nSo D2 is not empty.\nSo D2 is 5.",
      set: [[9,5]] },
    // 2
    { hint: "The cells next to D2 can not follow the rules with 2 or empty at D3. So D3 is 4.",
      set: [[15,4]] },
    // 3
    { hint: "The cells next to D3 can not follow the rules with 1 or empty at D4. So D4 is 3.",
      set: [[21,3]] },
    // 4
    { hint: "The clue 3↑︎ at F6 can not follow the rules with empty at F5. So F5 is 3.",
      set: [[29,3]] },
    // 5
    { hint: "The clue 1→︎ at B5 can not follow the rules with empty at C5. So C5 is 1.",
      set: [[26,1]] },
    // 6
    { hint: "The clue 2↓︎ at E1 can not follow the rules with 4 at E5. So E5 is 2.",
      set: [[28,2]] },
    // 7
    { hint: "The cells next to E5 can not follow the rules with 2, 3, 4, 5 or empty at E6. So E6 is 1.",
      set: [[34,1]] },
    // 8
    { hint: "The cells next to F5 can not follow the rules with 2 or empty at F4. So F4 is 4.",
      set: [[23,4]] },
    // 9
    { hint: "The cells next to F4 can not follow the rules with empty at F3. So F3 is 5.",
      set: [[17,5]] },
    // 10
    { hint: "The cells next to D4 can not follow the rules with empty at C4. So C4 is 2.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose B3 is empty. Then:\nThe cells next to B2 can not follow the rules with 3 at B2. B2 is 1, 5 or empty.\nThe cells next to A3 can not follow the rules with 2 or empty at A2. So A2 is 4.\nThe cells next to B4 can not follow the rules with 5 at B4. So B4 is empty.\nThe cells next to A1 can not follow the rules with 1 at A1. A1 is 5 or empty.\nNow the cells next to A2 can not be filled by the rules.\nSo B3 is not empty.\nSo B3 is 4.",
      set: [[13,4]] },
    // 12
    { hint: "The cells next to B3 can not follow the rules with 1 or empty at B2. So B2 is 3.",
      set: [[7,3]] },
    // 13
    { hint: "The cells next to B2 can not follow the rules with empty at A2. So A2 is 2.",
      set: [[6,2]] },
    // 14
    { hint: "The cells next to A2 can not follow the rules with empty at A1. So A1 is 1.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
