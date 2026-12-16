// Dosun-Fuwari, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo0LCJnIjoiMDEwMS4uLi4uLjAxMDAwMDAzMDEwMDAyMDMwMzAzMDIifX0',
  steps: [
    // 1
    { hint: "Suppose D3 is an iron ball. Then:\nThe room with D3 can not follow the rules with an iron ball at D4. So D4 is a balloon.\nNow D3 over D4 can not be filled by the rules.\nSo D3 is not an iron ball.\nSo D3 is a balloon.",
      set: [[11,2]] },
    // 2
    { hint: "The room with D3 can not follow the rules with empty or a balloon at D4. So D4 is an iron ball.",
      set: [[15,3]] },
    // 3
    { hint: "D2 over D3 can not follow the rules with empty or an iron ball at D2. So D2 is a balloon.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose C2 is an iron ball. Then:\nThe room with C2 can not follow the rules with an iron ball at C3. So C3 is empty.\nNow C2 over C3 can not be filled by the rules.\nSo C2 is not an iron ball.\nSo C2 is empty.",
      set: [[6,1]] },
    // 5
    { hint: "The room with C2 can not follow the rules with empty or a balloon at C3. So C3 is an iron ball.",
      set: [[10,3]] },
    // 6
    { hint: "C3 over C4 can not follow the rules with empty or a balloon at C4. So C4 is an iron ball.",
      set: [[14,3]] },
    // 7
    { hint: "The room with A1 can not follow the rules with empty or a balloon at A1. So A1 is an iron ball.",
      set: [[0,3]] },
    // 8
    { hint: "Suppose B1 is empty. Then:\nB1 over B2 can not follow the rules with a balloon at B2. So B2 is empty.\nB2 over B3 can not follow the rules with a balloon at B3. So B3 is empty.\nB3 over B4 can not follow the rules with a balloon at B4. So B4 is empty.\nNow the room with A1 can not be filled by the rules.\nSo B1 is not empty.\nSo B1 is a balloon.",
      set: [[1,2]] },
    // 9
    { hint: "The room with A1 can not follow the rules with a balloon or an iron ball at B2. So B2 is empty.",
      set: [[5,1]] },
    // 10
    { hint: "The room with A1 can not follow the rules with a balloon or an iron ball at B3. So B3 is empty.",
      set: [[9,1]] },
    // 11
    { hint: "B3 over B4 can not follow the rules with a balloon at B4. So B4 is empty.",
      set: [[13,1]] },
    // 12
    { hint: "Suppose A3 is empty. Then:\nThe room with A3 can not follow the rules with empty at A4. So A4 is a balloon.\nNow A3 over A4 can not be filled by the rules.\nSo A3 is not empty.\nSo A3 is a balloon.",
      set: [[8,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
