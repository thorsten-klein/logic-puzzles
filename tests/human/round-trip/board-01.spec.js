// Round Trip, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NSwiYyI6Ii4wLi4uLi41Li4yLi4uMi40LjAuIn19',
  steps: [
    // 1
    { hint: "The line between B2 and B3 can not follow the rules with empty at B2. So B2 is a line from top to bottom.",
      set: [[4,2],[5,2],[21,1],[26,1]] },
    // 2
    { hint: "The line between C2 and D2 can not follow the rules with a turn down and left at D2. So D2 is empty.",
      set: [[6,2],[7,2],[23,2],[28,2]] },
    // 3
    { hint: "The line between B3 and C3 can not follow the rules with a turn up and left at B3. So B3 is a crossing.",
      set: [[8,1],[9,1],[31,1]] },
    // 4
    { hint: "The line between D3 and E3 can not follow the rules with a turn down and left at D3. So D3 is a line from left to right.",
      set: [[10,1],[11,1],[33,2]] },
    // 5
    { hint: "Suppose A1 is a turn down and right. Then:\nThe line between A1 and B1 can not follow the rules with a turn down and right at B1. So B1 is a turn down and left.\nThe line between A1 and A2 can not follow the rules with empty at A2. So A2 is a line from top to bottom.\nThe line between B1 and C1 can not follow the rules with a line from left to right or a turn down and left at C1. C1 is empty or a turn down and right.\nThe line between A2 and A3 can not follow the rules with a turn down and right at A3. So A3 is a turn up and right.\nThe line between A3 and A4 can not follow the rules with a line from top to bottom or a turn up and right at A4. A4 is empty or a turn down and right.\nNow the clues of column A can not be filled by the rules.\nSo A1 is not a turn down and right.\nSo A1 is empty.",
      set: [[0,2],[20,2]] },
    // 6
    { hint: "Only a turn down and right fits at B1.",
      set: [[1,1]] },
    // 7
    { hint: "Only empty fits at A2.",
      set: [[25,2]] },
    // 8
    { hint: "Only a turn down and right fits at A3.",
      set: [[30,1]] },
    // 9
    { hint: "The clues of column A can not follow the rules with a line from top to bottom at A4. So A4 is a turn up and right.",
      set: [[12,1],[35,2]] },
    // 10
    { hint: "Only empty fits at A5.",
      set: [[16,2]] },
    // 11
    { hint: "The clues of column B can not follow the rules with a turn up and right at B5. So B5 is empty.",
      set: [[17,2],[36,2]] },
    // 12
    { hint: "Only a turn up and left fits at B4.",
      set: [[13,2]] },
    // 13
    { hint: "Suppose C1 is a line from left to right. Then:\n(2 steps before)\nThe line between D1 and E1 can not follow the rules with empty at E1. So E1 is a turn down and left.\nThe line between E1 and E2 can not follow the rules with empty at E2. So E2 is a line from top to bottom.\nThe line between C2 and C3 can not follow the rules with a crossing at C3. So C3 is a line from left to right.\nThe line between E2 and E3 can not follow the rules with a turn down and left at E3. So E3 is a turn up and left.\nThe line between C3 and C4 can not follow the rules with a line from top to bottom or a turn up and right at C4. C4 is empty or a turn down and right.\nThe line between E3 and E4 can not follow the rules with a line from top to bottom or a turn up and left at E4. E4 is empty or a turn down and left.\nNow the clues of column E can not be filled by the rules.\nSo C1 is not a line from left to right.\nSo C1 is a turn down and left.",
      set: [[2,2],[22,1]] },
    // 14
    { hint: "Only empty fits at D1.",
      set: [[3,2]] },
    // 15
    { hint: "Only empty fits at E1.",
      set: [[24,2]] },
    // 16
    { hint: "Only a line from top to bottom fits at C2.",
      set: [[27,1]] },
    // 17
    { hint: "Only empty fits at E2.",
      set: [[29,2]] },
    // 18
    { hint: "Only a crossing fits at C3.",
      set: [[32,1]] },
    // 19
    { hint: "Only a turn down and left fits at E3.",
      set: [[34,1]] },
    // 20
    { hint: "The clues of column E can not follow the rules with a line from top to bottom at E4. So E4 is a turn up and left.",
      set: [[15,1],[39,2]] },
    // 21
    { hint: "Only empty fits at E5.",
      set: [[19,2]] },
    // 22
    { hint: "The clues of column D can not follow the rules with a turn up and left at D5. So D5 is empty.",
      set: [[18,2],[38,2]] },
    // 23
    { hint: "Only a line from left to right fits at D4.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
