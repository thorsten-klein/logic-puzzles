// Round Trip, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NSwiYyI6Ii4yLjUzMC4yLi4uLi40My4uLi4uIiwicHJlc2V0IjoiMDAwMDIwMDAwMDAwMDAxMTAwMDAwMDAwMDIwMDAwMDAwMTAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Only empty fits at A2.",
      set: [[20,2]] },
    // 2
    { hint: "Only empty fits at A1.",
      set: [[0,2]] },
    // 3
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at C1. C1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a line from left to right or a turn down and left at D1. D1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a turn down and left at E1. So E1 is empty.",
      set: [[3,2],[24,2]] },
    // 4
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at C1. C1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a turn down and left at D1. So D1 is empty.",
      set: [[2,2],[23,2]] },
    // 5
    { hint: "The clues of row 1 can not follow the rules with a turn down and left at C1. So C1 is empty.",
      set: [[1,2],[22,2]] },
    // 6
    { hint: "Only empty fits at B1.",
      set: [[21,2]] },
    // 7
    { hint: "The clues of column E can not follow the rules with empty or a turn up and left at E3. E3 is a line from top to bottom or a turn down and left.\nThe line between E3 and E4 can not follow the rules with a turn down and left at E4. So E4 is a turn up and left.",
      set: [[34,1],[39,2]] },
    // 8
    { hint: "Only empty fits at E5.",
      set: [[19,2]] },
    // 9
    { hint: "Only a turn up and left fits at D5.",
      set: [[18,1]] },
    // 10
    { hint: "The clues of column E can not follow the rules with empty at E2. So E2 is a turn down and left.",
      set: [[7,1],[29,1]] },
    // 11
    { hint: "Only a line from top to bottom fits at E3.",
      set: [[11,2]] },
    // 12
    { hint: "The clues of column D can not follow the rules with a line from left to right at D2. So D2 is a turn down and right.",
      set: [[6,2],[28,1]] },
    // 13
    { hint: "Only a line from top to bottom fits at D3.",
      set: [[10,2]] },
    // 14
    { hint: "The clues of row 5 can not follow the rules with a turn up and right at A5. So A5 is empty.",
      set: [[16,2],[35,2]] },
    // 15
    { hint: "The clues of row 4 can not follow the rules with empty at A4. So A4 is a turn up and right.",
      set: [[12,1],[30,1]] },
    // 16
    { hint: "Only a turn down and right fits at A3.",
      set: [[8,1]] },
    // 17
    { hint: "The clues of row 5 can not follow the rules with empty at B5. So B5 is a turn up and right.",
      set: [[17,1],[36,1]] },
    // 18
    { hint: "Only a line from left to right fits at C5.",
      set: [[37,2]] },
    // 19
    { hint: "The clues of row 4 can not follow the rules with a turn down and left at B4. So B4 is a crossing.",
      set: [[13,1],[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
