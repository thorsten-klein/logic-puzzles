// Hebi-Ichigo, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hebi-ichigo', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGViaS1pY2hpZ28iLCJkIjp7Im4iOjgsImciOiIuLjUuLi4uLi4uLiNyMS4uIyMuLnI1LiMjLi5yNC4uLiMuIy4udTMuLi4uLi4uLi4uIy4uLiMuLi4jLnUzdTQuLi4uIyMuIn19',
  steps: [
    // 1
    { hint: "The clue 5→︎ at D3 can not follow the rules with 1, 2, 3, 4 or empty at E3. So E3 is 5.",
      set: [[20,5]] },
    // 2
    { hint: "The cells next to E3 can not follow the rules with 1, 2, 3, 5 or empty at E4. So E4 is 4.",
      set: [[28,4]] },
    // 3
    { hint: "The clue 3↑︎ at C5 can not follow the rules with 1, 2, 4, 5 or empty at C3. So C3 is 3.",
      set: [[18,3]] },
    // 4
    { hint: "The cells next to E4 can not follow the rules with 1 or empty at E5. So E5 is 3.",
      set: [[36,3]] },
    // 5
    { hint: "The clue 3↑︎ at H7 can not follow the rules with empty at H6. So H6 is 3.",
      set: [[47,3]] },
    // 6
    { hint: "The clue 1→︎ at E2 can not follow the rules with empty at F2. So F2 is 1.",
      set: [[13,1]] },
    // 7
    { hint: "The cells next to B3 can not follow the rules with empty at B2. So B2 is 1.",
      set: [[9,1]] },
    // 8
    { hint: "The cells next to C3 can not follow the rules with 2 or empty at C2. So C2 is 4.",
      set: [[10,4]] },
    // 9
    { hint: "The cells next to B2 can not follow the rules with empty at B3. So B3 is 2.",
      set: [[17,2]] },
    // 10
    { hint: "Suppose G2 is empty. Then:\nThe cells next to G1 can not follow the rules with 3 at G1. G1 is 1, 5 or empty.\nThe cells next to F2 can not follow the rules with 4 or empty at F1. So F1 is 2.\nThe cells next to E1 can not follow the rules with 5 at E1. E1 is 1 or empty.\nThe view of a head at E1 (looking left) can not follow the rules with 1 at E1. So E1 is empty.\nNow the cells next to F1 can not be filled by the rules.\nSo G2 is not empty.\nSo G2 is 2.",
      set: [[14,2]] },
    // 11
    { hint: "The cells next to G2 can not follow the rules with 1, 5 or empty at G1. So G1 is 3.",
      set: [[6,3]] },
    // 12
    { hint: "The cells next to G1 can not follow the rules with empty at F1. So F1 is 4.",
      set: [[5,4]] },
    // 13
    { hint: "The cells next to F1 can not follow the rules with empty at E1. So E1 is 5.",
      set: [[4,5]] },
    // 14
    { hint: "Suppose D5 is 2. Then:\n(24 steps before)\nThe cells next to C8 can not follow the rules with 2 or 4 at C8. So C8 is empty.\nThe cells next to B5 can not follow the rules with 2 at B5. So B5 is empty.\nThe cells next to B6 can not follow the rules with 3 at B6. So B6 is 5.\nThe cells next to C7 can not follow the rules with 1 or 5 at C7. So C7 is empty.\nThe cells next to B8 can not follow the rules with 1 or 5 at B8. So B8 is empty.\nThe cells next to A5 can not follow the rules with 3 at A5. So A5 is 5.\nNow the cells next to A6 can not be filled by the rules.\nSo D5 is not 2.\nSuppose F5 is 2. Then:\nThe cells next to E5 can not follow the rules with 2 at E6. So E6 is empty.\nThe cells next to F5 can not follow the rules with 5 at G5. So G5 is 1.\nThe cells next to G5 can not follow the rules with 2 at G6. So G6 is 4.\nThe cells next to G5 can not follow the rules with 2 at H5. So H5 is 4.\nNow the view of a head at G5 (looking right) can not be filled by the rules.\nSo F5 is not 2.\nThe cells next to E5 can not follow the rules with empty at E6. So E6 is 2.",
      set: [[44,2]] },
    // 15
    { hint: "Suppose G5 is 1. Then:\nThe view of a head at G5 (looking left) can not follow the rules with 2 at H5. So H5 is 4.\nNow the cells next to H5 can not be filled by the rules.\nSo G5 is not 1.\nSo G5 is 5.",
      set: [[38,5]] },
    // 16
    { hint: "The cells next to H6 can not follow the rules with empty at H5. So H5 is 4.",
      set: [[39,4]] },
    // 17
    { hint: "The cells next to H6 can not follow the rules with empty at G6. So G6 is 2.",
      set: [[46,2]] },
    // 18
    { hint: "The cells next to G6 can not follow the rules with 2, 3, 4, 5 or empty at G7. So G7 is 1.",
      set: [[54,1]] },
    // 19
    { hint: "Suppose A6 is empty. Then:\n(3 steps before)\nThe cells next to A5 can not follow the rules with empty at A4. So A4 is 5.\nThe cells next to A5 can not follow the rules with 1, 2, 4, 5 or empty at B5. So B5 is 3.\nThe cells next to B5 can not follow the rules with 1, 3, 4, 5 or empty at B6. So B6 is 2.\nThe cells next to B6 can not follow the rules with 2, 3, 4, 5 or empty at C6. So C6 is 1.\nThe cells next to C6 can not follow the rules with 1, 2, 3 or 5 at C7. C7 is 4 or empty.\nThe cells next to C6 can not follow the rules with 1 or 5 at D6. So D6 is empty.\nNow the view of a head at C6 (looking right) can not be filled by the rules.\nSo A6 is not empty.\nSo A6 is 4.",
      set: [[40,4]] },
    // 20
    { hint: "The cells next to E6 can not follow the rules with 2, 3, 4, 5 or empty at E7. So E7 is 1.",
      set: [[52,1]] },
    // 21
    { hint: "The cells next to A5 can not follow the rules with 3 at A5. So A5 is 5.",
      set: [[32,5]] },
    // 22
    { hint: "The cells next to A6 can not follow the rules with 1 or empty at B6. So B6 is 3.",
      set: [[41,3]] },
    // 23
    { hint: "The cells next to B6 can not follow the rules with 1, 3, 4, 5 or empty at C6. So C6 is 2.",
      set: [[42,2]] },
    // 24
    { hint: "The cells next to C6 can not follow the rules with 5 or empty at C7. So C7 is 1.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
