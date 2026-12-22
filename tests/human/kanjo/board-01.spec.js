// Kanjo, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjQsImciOiIuLi4uLjIxLi4uLi4uLi4uIiwiZiI6IjAwMDAwMDAwODQwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at D1.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "Every cell is on a loop. Only a turn up and right fits at A4.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn down and right fits at A3.",
      set: [[16,2]] },
    // 5
    { hint: "Every cell is on a loop. Only a turn up and right fits at A2.",
      set: [[3,1]] },
    // 6
    { hint: "Every cell is on a loop. Only a turn up and left fits at D4.",
      set: [[11,1],[23,1]] },
    // 7
    { hint: "Suppose B4 is a turn up and left. Then:\n(6 steps before)\nThe line between C3 and C4 can not follow the rules with a line from left to right or a turn up and left at C3. C3 is a turn down and left or a crossing.\nThe line between B1 and B2 can not follow the rules with a turn down and left at B1. So B1 is a line from left to right.\nThe line between B1 and C1 can not follow the rules with a turn down and right at C1. So C1 is a line from left to right.\nThe line between C1 and C2 can not follow the rules with a line from top to bottom or a turn up and right at C2. So C2 is a turn down and right.\nThe line between C2 and D2 can not follow the rules with a line from top to bottom at D2. So D2 is a turn up and left.\nThe line between C2 and C3 can not follow the rules with a turn down and left at C3. So C3 is a crossing.\nNow the loop through C2 can not be filled by the rules.\nSo B4 is not a turn up and left.\nSo B4 is a line from left to right.",
      set: [[10,1],[21,2]] },
    // 8
    { hint: "Every cell is on a loop. Only a line from left to right fits at C4.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose B3 is a turn up and left. Then:\nThe line between B2 and B3 can not follow the rules with a line from left to right or a turn up and left at B2. So B2 is a turn down and left.\nThe loop through C2 can not follow the rules with a line from left to right, a turn down and left or a turn up and left at C2. C2 is a line from top to bottom, a turn down and right or a turn up and right.\nThe line between B3 and C3 can not follow the rules with a line from left to right or a turn up and left at C3. So C3 is a turn up and right.\nThe line between C3 and D3 can not follow the rules with a line from top to bottom at D3. So D3 is a turn down and left.\nThe line between B1 and B2 can not follow the rules with a turn down and left at B1. So B1 is a line from left to right.\nThe line between C2 and C3 can not follow the rules with a turn up and right at C2. C2 is a line from top to bottom or a turn down and right.\nNow the loop through C2 can not be filled by the rules.\nSo B3 is not a turn up and left.\nSo B3 is a line from left to right.",
      set: [[7,1],[17,2]] },
    // 10
    { hint: "Suppose B1 is a line from left to right. Then:\nThe line between B1 and C1 can not follow the rules with a turn down and right at C1. So C1 is a line from left to right.\nThe line between B1 and B2 can not follow the rules with a turn up and left at B2. So B2 is a line from left to right.\nThe line between C1 and C2 can not follow the rules with a line from top to bottom, a turn up and right or a turn up and left at C2. C2 is a line from left to right, a turn down and right or a turn down and left.\nThe line between B2 and C2 can not follow the rules with a turn down and right at C2. C2 is a line from left to right or a turn down and left.\nNow the loop through C2 can not be filled by the rules.\nSo B1 is not a line from left to right.\nSo B1 is a turn down and left.",
      set: [[1,2],[13,1]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn down and right fits at C1.",
      set: [[14,1]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and left fits at B2.",
      set: [[4,2]] },
    // 13
    { hint: "Suppose C2 is a turn up and right. Then:\nThe line between C2 and D2 can not follow the rules with a line from top to bottom at D2. So D2 is a turn up and left.\nThe line between C2 and C3 can not follow the rules with a turn up and left at C3. So C3 is a line from left to right.\nThe line between D2 and D3 can not follow the rules with a line from top to bottom at D3. So D3 is a turn down and left.\nNow the loop through D2 can not be filled by the rules.\nSo C2 is not a turn up and right.\nSo C2 is a line from top to bottom.",
      set: [[5,2],[18,1]] },
    // 14
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at D2.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
