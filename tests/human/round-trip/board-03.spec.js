// Round Trip, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6Ii4uLi4uLjMuNC4uMi4uMi4wLjM0LjQuMCJ9fQ',
  steps: [
    // 1
    { hint: "The clues of column F can not follow the rules with a turn up and left at F6. So F6 is empty.",
      set: [[29,2],[59,2]] },
    // 2
    { hint: "The clues of column F can not follow the rules with a turn up and left at F5. So F5 is empty.",
      set: [[24,2],[53,2]] },
    // 3
    { hint: "The clues of column F can not follow the rules with a turn up and left at F4. So F4 is empty.",
      set: [[19,2],[47,2]] },
    // 4
    { hint: "The clues of column F can not follow the rules with a turn up and left at F3. So F3 is empty.",
      set: [[14,2],[41,2]] },
    // 5
    { hint: "The clues of column F can not follow the rules with a turn up and left at F2. So F2 is empty.",
      set: [[9,2],[35,2]] },
    // 6
    { hint: "Only empty fits at F1.",
      set: [[4,2]] },
    // 7
    { hint: "The clues of column E can not follow the rules with a turn down and left at E1. So E1 is empty.",
      set: [[3,2],[34,2]] },
    // 8
    { hint: "The clues of column E can not follow the rules with a turn down and left at E2. So E2 is empty.",
      set: [[8,2],[40,2]] },
    // 9
    { hint: "The clues of column E can not follow the rules with a turn down and left at E3. So E3 is empty.",
      set: [[13,2],[46,2]] },
    // 10
    { hint: "The clues of column E can not follow the rules with a turn down and left at E4. So E4 is empty.",
      set: [[18,2],[52,2]] },
    // 11
    { hint: "The clues of column E can not follow the rules with a turn down and left at E5. So E5 is empty.",
      set: [[23,2],[58,2]] },
    // 12
    { hint: "Only empty fits at E6.",
      set: [[28,2]] },
    // 13
    { hint: "The line between B3 and B4 can not follow the rules with a line from left to right at B3. So B3 is a crossing.",
      set: [[10,1],[11,1],[37,1],[43,1]] },
    // 14
    { hint: "The line between D3 and D4 can not follow the rules with a turn up and left at D3. So D3 is a turn down and left.",
      set: [[12,1],[39,2],[45,1]] },
    // 15
    { hint: "The clues of column D can not follow the rules with empty at D6. So D6 is a turn up and left.",
      set: [[27,1],[57,1]] },
    // 16
    { hint: "The clues of column D can not follow the rules with a turn down and left at D5. So D5 is a line from top to bottom.",
      set: [[22,2],[51,1]] },
    // 17
    { hint: "Only a line from top to bottom fits at D4.",
      set: [[17,2]] },
    // 18
    { hint: "The clues of row 6 can not follow the rules with a line from left to right at C6. So C6 is a turn up and right.",
      set: [[26,2],[56,1]] },
    // 19
    { hint: "The clues of column B can not follow the rules with a turn up and left at B6. So B6 is empty.",
      set: [[25,2],[55,2]] },
    // 20
    { hint: "Only empty fits at A6.",
      set: [[54,2]] },
    // 21
    { hint: "Suppose A1 is empty. Then:\n(17 steps before)\nThe line between A2 and B2 can not follow the rules with a crossing at B2. So B2 is a line from top to bottom.\nThe line between B2 and C2 can not follow the rules with a line from left to right at C2. So C2 is a turn down and right.\nThe line between C2 and C3 can not follow the rules with a line from left to right at C3. So C3 is a crossing.\nThe line between C3 and C4 can not follow the rules with empty or a turn down and left at C4. C4 is a line from top to bottom or a turn up and left.\nThe line between A4 and B4 can not follow the rules with a turn up and left at B4. So B4 is a turn up and right.\nThe line between B4 and C4 can not follow the rules with a line from top to bottom at C4. So C4 is a turn up and left.\nNow the clues of column C can not be filled by the rules.\nSo A1 is not empty.\nSo A1 is a turn down and right.",
      set: [[0,1],[30,1]] },
    // 22
    { hint: "The clues of row 1 can not follow the rules with a turn down and left at D1. So D1 is empty.",
      set: [[2,2],[33,2]] },
    // 23
    { hint: "Only empty fits at D2.",
      set: [[7,2]] },
    // 24
    { hint: "The clues of row 1 can not follow the rules with empty at C1. So C1 is a turn down and left.",
      set: [[1,1],[32,1]] },
    // 25
    { hint: "Only a line from left to right fits at B1.",
      set: [[31,2]] },
    // 26
    { hint: "The clues of column C can not follow the rules with a line from top to bottom at C2. So C2 is a turn up and left.",
      set: [[6,1],[38,2]] },
    // 27
    { hint: "Only a turn down and right fits at B2.",
      set: [[5,2]] },
    // 28
    { hint: "Only a line from top to bottom fits at A2.",
      set: [[36,1]] },
    // 29
    { hint: "Only a turn up and right fits at A3.",
      set: [[42,2]] },
    // 30
    { hint: "Only a line from left to right fits at C3.",
      set: [[44,2]] },
    // 31
    { hint: "The clues of column A can not follow the rules with a turn up and right at A5. So A5 is empty.",
      set: [[20,2],[48,2]] },
    // 32
    { hint: "Only empty fits at A4.",
      set: [[15,2]] },
    // 33
    { hint: "The clues of column B can not follow the rules with empty at B5. So B5 is a turn up and right.",
      set: [[21,1],[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
