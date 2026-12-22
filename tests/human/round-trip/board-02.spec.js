// Round Trip, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NSwiYyI6IjAzLi4uLi4zLi4wLi4uLi4zNDIuIn19',
  steps: [
    // 1
    { hint: "The clues of row 1 can not follow the rules with a turn down and right at A1. So A1 is empty.",
      set: [[0,2],[20,2]] },
    // 2
    { hint: "The clues of row 1 can not follow the rules with a turn down and right at B1. So B1 is empty.",
      set: [[1,2],[21,2]] },
    // 3
    { hint: "The clues of row 1 can not follow the rules with a turn down and right at C1. So C1 is empty.",
      set: [[2,2],[22,2]] },
    // 4
    { hint: "The clues of row 1 can not follow the rules with a turn down and right at D1. So D1 is empty.",
      set: [[3,2],[23,2]] },
    // 5
    { hint: "Only empty fits at E1.",
      set: [[24,2]] },
    // 6
    { hint: "The clues of column A can not follow the rules with a turn down and right at A2. So A2 is empty.",
      set: [[4,2],[25,2]] },
    // 7
    { hint: "The clues of column A can not follow the rules with a turn down and right at A3. So A3 is empty.",
      set: [[8,2],[30,2]] },
    // 8
    { hint: "The clues of column A can not follow the rules with a turn down and right at A4. So A4 is empty.",
      set: [[12,2],[35,2]] },
    // 9
    { hint: "Only empty fits at A5.",
      set: [[16,2]] },
    // 10
    { hint: "The line between C2 and C3 can not follow the rules with a line from left to right at C2. So C2 is a turn down and right.",
      set: [[5,2],[6,1],[27,1]] },
    // 11
    { hint: "Only empty fits at B2.",
      set: [[26,2]] },
    // 12
    { hint: "The clues of row 2 can not follow the rules with a turn down and left at D2. So D2 is a line from left to right.",
      set: [[7,1],[28,2]] },
    // 13
    { hint: "Only a turn down and left fits at E2.",
      set: [[29,1]] },
    // 14
    { hint: "The clues of column B can not follow the rules with empty at B5. So B5 is a turn up and right.",
      set: [[17,1],[36,1]] },
    // 15
    { hint: "The clues of column B can not follow the rules with a turn down and right at B4. So B4 is a line from top to bottom.",
      set: [[13,2],[31,1]] },
    // 16
    { hint: "Only a turn down and right fits at B3.",
      set: [[9,1]] },
    // 17
    { hint: "The clues of row 3 can not follow the rules with a turn up and left at E3. So E3 is a line from top to bottom.",
      set: [[11,2],[34,1]] },
    // 18
    { hint: "The clues of row 3 can not follow the rules with empty at D3. So D3 is a turn down and left.",
      set: [[10,1],[33,1]] },
    // 19
    { hint: "Only a crossing fits at C3.",
      set: [[32,1]] },
    // 20
    { hint: "The clues of column C can not follow the rules with a line from left to right at C5. So C5 is a turn up and left.",
      set: [[18,2],[37,1]] },
    // 21
    { hint: "Only a line from top to bottom fits at C4.",
      set: [[14,2]] },
    // 22
    { hint: "The clues of column D can not follow the rules with a turn up and right at D5. So D5 is empty.",
      set: [[19,2],[38,2]] },
    // 23
    { hint: "Only a turn up and right fits at D4.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
