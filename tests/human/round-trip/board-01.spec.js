// Round Trip, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NSwiYyI6Ii4uMC4uLi4uLi4uLi4uLjAuNTMwIiwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMTAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D3 is a crossing.\nNow the clues of row 3 can not be filled by the rules. So D3 is a line from top to bottom.",
      set: [[10,2],[11,2]] },
    // 2
    { hint: "The clues of column E can not follow the rules with a line from top to bottom or a turn up and left at E2. E2 is empty or a turn down and left.\nThe clues of column E can not follow the rules with a line from top to bottom at E3. So E3 is empty.",
      set: [[29,2],[34,2]] },
    // 3
    { hint: "The clues of column E can not follow the rules with a turn up and left at E2. So E2 is empty.",
      set: [[7,2],[24,2]] },
    // 4
    { hint: "Only empty fits at E1.",
      set: [[3,2]] },
    // 5
    { hint: "The clues of column D can not follow the rules with a line from top to bottom at D2. So D2 is a turn down and left.",
      set: [[6,1],[23,2]] },
    // 6
    { hint: "Only empty fits at D1.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose A5 is a turn up and right.\nNow the clues of column A can not be filled by the rules. So A5 is empty.",
      set: [[16,2],[35,2]] },
    // 8
    { hint: "The clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A2. A2 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A3. A3 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a turn up and right at A4. So A4 is empty.",
      set: [[12,2],[30,2]] },
    // 9
    { hint: "The clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A2. A2 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a turn up and right at A3. So A3 is empty.",
      set: [[8,2],[25,2]] },
    // 10
    { hint: "The clues of column A can not follow the rules with a turn up and right at A2. So A2 is empty.",
      set: [[4,2],[20,2]] },
    // 11
    { hint: "Only empty fits at A1.",
      set: [[0,2]] },
    // 12
    { hint: "The clues of column E can not follow the rules with a turn up and left at E5. So E5 is empty.",
      set: [[19,2],[39,2]] },
    // 13
    { hint: "Only empty fits at E4.",
      set: [[15,2]] },
    // 14
    { hint: "The clues of column D can not follow the rules with a turn up and left at D5. So D5 is empty.",
      set: [[18,2],[38,2]] },
    // 15
    { hint: "Only a turn up and left fits at D4.",
      set: [[14,1]] },
    // 16
    { hint: "Suppose C5 is empty.\nNow the clues of column C can not be filled by the rules. So C5 is a turn up and left.",
      set: [[17,1],[37,1]] },
    // 17
    { hint: "Only a turn up and right fits at B5.",
      set: [[36,1]] },
    // 18
    { hint: "The clues of column C can not follow the rules with a line from left to right or a turn down and right at C2. C2 is a turn up and right or a crossing.\nThe clues of column C can not follow the rules with empty or a turn down and left at C3. C3 is a line from top to bottom or a turn up and left.\nThe clues of column C can not follow the rules with a turn down and right at C4. So C4 is a crossing.",
      set: [[13,1],[32,1]] },
    // 19
    { hint: "Only a turn down and right fits at B4.",
      set: [[31,2]] },
    // 20
    { hint: "The clues of row 3 can not follow the rules with a turn up and right at B3. So B3 is empty.",
      set: [[9,2],[26,2]] },
    // 21
    { hint: "Only a line from top to bottom fits at C3.",
      set: [[27,1]] },
    // 22
    { hint: "The clues of column C can not follow the rules with a turn down and right at C2. So C2 is a crossing.",
      set: [[5,1],[22,1]] },
    // 23
    { hint: "Only a turn down and left fits at C1.",
      set: [[1,1]] },
    // 24
    { hint: "Only a turn down and right fits at B1.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
