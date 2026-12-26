// Round Trip, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6Ii4yLi4uNDAuNDIyLi4yLi4uLjAuMzMuMiIsInByZXNldCI6IjAwMDAwMDIwMDAwMDAwMDAwMDAwMDAyMjAwMjAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDIwMDAyMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only empty fits at D5.",
      set: [[57,2]] },
    // 2
    { hint: "Only empty fits at B6.",
      set: [[25,2]] },
    // 3
    { hint: "Only empty fits at A6.",
      set: [[54,2]] },
    // 4
    { hint: "Suppose F1 is a turn down and left.\nNow the clues of row 1 can not be filled by the rules. So F1 is empty.",
      set: [[4,2],[35,2]] },
    // 5
    { hint: "Suppose E1 is a turn down and left.\nNow the clues of row 1 can not be filled by the rules. So E1 is empty.",
      set: [[3,2],[34,2]] },
    // 6
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at B1. B1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a line from left to right or a turn down and left at C1. C1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a turn down and left at D1. So D1 is empty.",
      set: [[2,2],[33,2]] },
    // 7
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at B1. B1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a turn down and left at C1. So C1 is empty.",
      set: [[1,2],[32,2]] },
    // 8
    { hint: "The clues of row 1 can not follow the rules with a turn down and left at B1. So B1 is empty.",
      set: [[0,2],[31,2]] },
    // 9
    { hint: "Only empty fits at A1.",
      set: [[30,2]] },
    // 10
    { hint: "Only empty fits at B2.",
      set: [[5,2]] },
    // 11
    { hint: "Only empty fits at A2.",
      set: [[36,2]] },
    // 12
    { hint: "The clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A4. A4 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a turn up and right at A5. So A5 is empty.",
      set: [[20,2],[48,2]] },
    // 13
    { hint: "The clues of column A can not follow the rules with a turn up and right at A4. So A4 is empty.",
      set: [[15,2],[42,2]] },
    // 14
    { hint: "Only empty fits at A3.",
      set: [[10,2]] },
    // 15
    { hint: "The clues of row 6 can not follow the rules with empty at C6. So C6 is a turn up and right.",
      set: [[27,1],[56,1]] },
    // 16
    { hint: "Only a line from left to right fits at D6.",
      set: [[28,1]] },
    // 17
    { hint: "The clues of column C can not follow the rules with a line from top to bottom, a turn up and right, a turn up and left or a crossing at C4. C4 is empty, a line from left to right, a turn down and right or a turn down and left.\nThe clues of column C can not follow the rules with a turn down and left at C5. So C5 is a line from top to bottom.",
      set: [[21,2],[50,1]] },
    // 18
    { hint: "Only empty fits at B5.",
      set: [[49,2]] },
    // 19
    { hint: "The clues of column B can not follow the rules with empty at B3. So B3 is a turn down and right.",
      set: [[11,1],[43,1]] },
    // 20
    { hint: "Only a turn up and right fits at B4.",
      set: [[16,1]] },
    // 21
    { hint: "The clues of column C can not follow the rules with a crossing at C4. So C4 is a turn down and left.",
      set: [[17,2],[44,2]] },
    // 22
    { hint: "The clues of column D can not follow the rules with empty, a line from left to right, a turn down and right or a turn down and left at D3. D3 is a line from top to bottom, a turn up and right, a turn up and left or a crossing.\nThe clues of column D can not follow the rules with empty at D4. So D4 is a turn up and right.",
      set: [[18,1],[45,1]] },
    // 23
    { hint: "The clues of row 6 can not follow the rules with a turn up and left at E6. So E6 is a line from left to right.",
      set: [[29,1],[58,2]] },
    // 24
    { hint: "Only a turn up and left fits at F6.",
      set: [[59,1]] },
    // 25
    { hint: "The clues of row 5 can not follow the rules with a line from top to bottom at F5. So F5 is a turn down and left.",
      set: [[24,1],[53,2]] },
    // 26
    { hint: "Only a turn up and right fits at E5.",
      set: [[52,1]] },
    // 27
    { hint: "The clues of row 4 can not follow the rules with a turn up and left at F4. So F4 is empty.",
      set: [[19,2],[47,2]] },
    // 28
    { hint: "Only a turn down and left fits at E4.",
      set: [[46,2]] },
    // 29
    { hint: "The clues of row 3 can not follow the rules with a line from top to bottom or a turn down and right at D3. D3 is a turn down and left or a crossing.\nThe clues of row 3 can not follow the rules with empty or a turn up and right at E3. E3 is a line from left to right or a turn up and left.\nThe clues of row 3 can not follow the rules with a turn up and left at F3. So F3 is empty.",
      set: [[14,2],[41,2]] },
    // 30
    { hint: "Only empty fits at F2.",
      set: [[9,2]] },
    // 31
    { hint: "The clues of row 3 can not follow the rules with a line from top to bottom or a turn down and right at D3. D3 is a turn down and left or a crossing.\nThe clues of row 3 can not follow the rules with empty at E3. So E3 is a turn up and left.",
      set: [[13,1],[40,1]] },
    // 32
    { hint: "Only a turn down and left fits at E2.",
      set: [[8,1]] },
    // 33
    { hint: "The clues of row 2 can not follow the rules with a turn down and right at C2. So C2 is empty.",
      set: [[7,2],[38,2]] },
    // 34
    { hint: "Only a turn down and right fits at D2.",
      set: [[39,1]] },
    // 35
    { hint: "Only a line from left to right fits at C3.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
