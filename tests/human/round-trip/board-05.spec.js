// Round Trip, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6IjIuNDM0Mi4zLi4uMi40Mi4uLjAuMi4zLiJ9fQ',
  steps: [
    // 1
    { hint: "The clues of column A can not follow the rules with a turn up and right at A6. So A6 is empty.",
      set: [[25,2],[54,2]] },
    // 2
    { hint: "The clues of column A can not follow the rules with a turn up and right at A5. So A5 is empty.",
      set: [[20,2],[48,2]] },
    // 3
    { hint: "The clues of column A can not follow the rules with a turn up and right at A4. So A4 is empty.",
      set: [[15,2],[42,2]] },
    // 4
    { hint: "The clues of column A can not follow the rules with a turn up and right at A3. So A3 is empty.",
      set: [[10,2],[36,2]] },
    // 5
    { hint: "The clues of column A can not follow the rules with a turn up and right at A2. So A2 is empty.",
      set: [[5,2],[30,2]] },
    // 6
    { hint: "Only empty fits at A1.",
      set: [[0,2]] },
    // 7
    { hint: "Suppose B1 is a turn down and right. Then:\n(18 steps before)\nThe line between C4 and D4 can not follow the rules with empty or a line from top to bottom at D4. D4 is a turn down and left or a turn up and left.\nThe line between C4 and C5 can not follow the rules with a line from left to right or a turn down and right at C5. C5 is a turn up and right or a crossing.\nThe line between D4 and E4 can not follow the rules with a line from left to right, a turn down and left, a turn up and left or a crossing at E4. E4 is empty, a line from top to bottom, a turn down and right or a turn up and right.\nThe clues of row 2 can not follow the rules with empty, a line from top to bottom, a turn down and right or a turn up and right at E2. E2 is a line from left to right, a turn down and left, a turn up and left or a crossing.\nThe clues of row 2 can not follow the rules with a turn down and left or a turn up and left at F2. F2 is empty or a line from top to bottom.\nThe clues of row 3 can not follow the rules with a turn down and left or a turn up and left at E3. E3 is a line from left to right or a crossing.\nNow the clues of column C can not be filled by the rules.\nSo B1 is not a turn down and right.\nSo B1 is empty.",
      set: [[1,2],[31,2]] },
    // 8
    { hint: "The line between B3 and B4 can not follow the rules with a turn down and right at B4. So B4 is a line from top to bottom.",
      set: [[16,2],[43,1],[49,1]] },
    // 9
    { hint: "Suppose F6 is a turn up and left. Then:\n(31 steps before)\nThe line between C4 and C5 can not follow the rules with a turn down and right at C4. So C4 is a turn up and right.\nThe line between D5 and D6 can not follow the rules with a crossing at D5. So D5 is a line from left to right.\nThe line between F2 and F3 can not follow the rules with a line from top to bottom or a turn down and left at F2. F2 is empty or a turn up and left.\nThe line between C3 and C4 can not follow the rules with a line from left to right at C3. So C3 is a crossing.\nThe line between D4 and D5 can not follow the rules with a crossing at D4. So D4 is a line from left to right.\nThe clues of column C can not follow the rules with a line from top to bottom or a turn down and right at C2. C2 is empty or a turn up and right.\nNow the line between C2 and C3 can not be filled by the rules.\nSo F6 is not a turn up and left.\nSo F6 is empty.",
      set: [[29,2],[59,2]] },
    // 10
    { hint: "Suppose E6 is a turn up and left. Then:\n(29 steps before)\nThe line between D2 and E2 can not follow the rules with empty, a line from top to bottom, a turn down and left or a turn up and left at D2. D2 is a line from left to right, a turn down and right, a turn up and right or a crossing.\nThe line between D2 and D3 can not follow the rules with a line from left to right or a turn up and right at D2. D2 is a turn down and right or a crossing.\nThe line between E2 and E3 can not follow the rules with a line from left to right or a turn up and left at E2. E2 is a turn down and left or a crossing.\nThe line between C3 and C4 can not follow the rules with a line from left to right at C3. So C3 is a crossing.\nThe line between E3 and F3 can not follow the rules with a turn down and left at F3. So F3 is a line from top to bottom.\nThe clues of column C can not follow the rules with a line from top to bottom or a turn down and right at C2. C2 is empty or a turn up and right.\nNow the line between C2 and C3 can not be filled by the rules.\nSo E6 is not a turn up and left.\nSo E6 is empty.",
      set: [[28,2],[58,2]] },
    // 11
    { hint: "Suppose B2 is a turn down and right. Then:\n(4 steps before)\nThe clues of row 3 can not follow the rules with a turn down and left or a turn up and left at E3. E3 is a line from left to right or a crossing.\nThe clues of row 5 can not follow the rules with a line from left to right at E5. So E5 is a turn up and left.\nThe clues of column E can not follow the rules with a crossing at E3. So E3 is a line from left to right.\nThe clues of column E can not follow the rules with a line from left to right or a turn down and left at E4. E4 is a turn up and left or a crossing.\nThe line between E2 and E3 can not follow the rules with a line from top to bottom, a turn down and right, a turn down and left or a crossing at E2. E2 is empty, a line from left to right, a turn up and right or a turn up and left.\nThe line between E3 and F3 can not follow the rules with empty or a line from top to bottom at F3. F3 is a turn down and left or a turn up and left.\nNow the line between E3 and E4 can not be filled by the rules.\nSo B2 is not a turn down and right.\nSo B2 is empty.",
      set: [[6,2],[37,2]] },
    // 12
    { hint: "Only a turn down and right fits at B3.",
      set: [[11,1]] },
    // 13
    { hint: "The clues of column B can not follow the rules with a turn up and right at B5. So B5 is a line from top to bottom.",
      set: [[21,2],[55,1]] },
    // 14
    { hint: "Only a turn up and right fits at B6.",
      set: [[26,1]] },
    // 15
    { hint: "The clues of row 6 can not follow the rules with a line from left to right at C6. So C6 is a turn up and left.",
      set: [[27,2],[56,1]] },
    // 16
    { hint: "Only empty fits at D6.",
      set: [[57,2]] },
    // 17
    { hint: "The clues of column C can not follow the rules with a line from top to bottom at C5. So C5 is a turn down and right.",
      set: [[22,1],[50,2]] },
    // 18
    { hint: "The clues of row 5 can not follow the rules with a turn up and left at D5. So D5 is a line from left to right.",
      set: [[23,1],[51,2]] },
    // 19
    { hint: "The clues of row 5 can not follow the rules with a turn up and left at E5. So E5 is a line from left to right.",
      set: [[24,1],[52,2]] },
    // 20
    { hint: "Only a turn up and left fits at F5.",
      set: [[53,1]] },
    // 21
    { hint: "The line between D3 and E3 can not follow the rules with a line from top to bottom at E3. So E3 is a turn up and left.",
      set: [[13,1],[14,2],[40,1],[46,2]] },
    // 22
    { hint: "The clues of column E can not follow the rules with a turn down and left at E2. So E2 is a crossing.",
      set: [[8,1],[9,1],[34,1]] },
    // 23
    { hint: "The line between D4 and E4 can not follow the rules with empty at E4. So E4 is a line from left to right.",
      set: [[18,1],[19,1]] },
    // 24
    { hint: "Only a turn down and left fits at F4.",
      set: [[47,2]] },
    // 25
    { hint: "Only empty fits at F3.",
      set: [[41,2]] },
    // 26
    { hint: "Only a turn up and left fits at F2.",
      set: [[35,1]] },
    // 27
    { hint: "Only a turn down and left fits at F1.",
      set: [[4,1]] },
    // 28
    { hint: "Only a turn down and right fits at E1.",
      set: [[3,2]] },
    // 29
    { hint: "The clues of row 4 can not follow the rules with a turn up and right at C4. So C4 is empty.",
      set: [[17,2],[44,2]] },
    // 30
    { hint: "Only a turn up and right fits at D4.",
      set: [[45,1]] },
    // 31
    { hint: "The clues of row 3 can not follow the rules with a turn up and left at C3. So C3 is a line from left to right.",
      set: [[12,1],[38,2]] },
    // 32
    { hint: "Only a crossing fits at D3.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
