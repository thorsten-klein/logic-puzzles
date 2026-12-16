// Dosun-Fuwari, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiMDAuLi4uMDYwNjAwLi4wNDAxMDYuLjA0MDQwMS4uMDIwNTAxMDEwMzAyMDUwMzAzMDMifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is an iron ball. Then:\nThe room with A1 can not follow the rules with an iron ball at A2. So A2 is a balloon.\nNow A1 over A2 can not be filled by the rules.\nSo A1 is not an iron ball.\nSo A1 is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "The room with A1 can not follow the rules with empty or a balloon at A2. So A2 is an iron ball.",
      set: [[5,3]] },
    // 3
    { hint: "Suppose A4 is an iron ball. Then:\nThe room with A4 can not follow the rules with an iron ball at A5. So A5 is a balloon.\nNow A4 over A5 can not be filled by the rules.\nSo A4 is not an iron ball.\nSo A4 is a balloon.",
      set: [[15,2]] },
    // 4
    { hint: "The room with A4 can not follow the rules with empty or a balloon at A5. So A5 is an iron ball.",
      set: [[20,3]] },
    // 5
    { hint: "Suppose B4 is an iron ball. Then:\nThe room with B4 can not follow the rules with an iron ball at B5. So B5 is a balloon.\nNow B4 over B5 can not be filled by the rules.\nSo B4 is not an iron ball.\nSo B4 is a balloon.",
      set: [[16,2]] },
    // 6
    { hint: "The room with B4 can not follow the rules with empty or a balloon at B5. So B5 is an iron ball.",
      set: [[21,3]] },
    // 7
    { hint: "B3 over B4 can not follow the rules with empty or an iron ball at B3. So B3 is a balloon.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose C2 is an iron ball. Then:\nThe room with C2 can not follow the rules with an iron ball at C3. So C3 is empty.\nNow C2 over C3 can not be filled by the rules.\nSo C2 is not an iron ball.\nSo C2 is empty.",
      set: [[7,1]] },
    // 9
    { hint: "The room with C2 can not follow the rules with empty or a balloon at C3. So C3 is an iron ball.",
      set: [[12,3]] },
    // 10
    { hint: "C3 over C4 can not follow the rules with empty or a balloon at C4. So C4 is an iron ball.",
      set: [[17,3]] },
    // 11
    { hint: "C4 over C5 can not follow the rules with empty or a balloon at C5. So C5 is an iron ball.",
      set: [[22,3]] },
    // 12
    { hint: "Suppose D1 is empty. Then:\nThe room with D1 can not follow the rules with empty at E1. E1 is a balloon or an iron ball.\nThe room with D1 can not follow the rules with empty at E2. E2 is a balloon or an iron ball.\nD1 over D2 can not follow the rules with a balloon at D2. So D2 is empty.\nD2 over D3 can not follow the rules with a balloon at D3. So D3 is empty.\nD3 over D4 can not follow the rules with a balloon at D4. So D4 is empty.\nD4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.\nNow the room with D2 can not be filled by the rules.\nSo D1 is not empty.\nSo D1 is a balloon.",
      set: [[3,2]] },
    // 13
    { hint: "Suppose E1 is an iron ball. Then:\nThe room with D1 can not follow the rules with an iron ball at E2. So E2 is empty.\nNow E1 over E2 can not be filled by the rules.\nSo E1 is not an iron ball.\nSo E1 is empty.",
      set: [[4,1]] },
    // 14
    { hint: "The room with D1 can not follow the rules with empty or a balloon at E2. So E2 is an iron ball.",
      set: [[9,3]] },
    // 15
    { hint: "Suppose D2 is empty. Then:\nD2 over D3 can not follow the rules with a balloon at D3. So D3 is empty.\nD3 over D4 can not follow the rules with a balloon at D4. So D4 is empty.\nD4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.\nNow the room with D2 can not be filled by the rules.\nSo D2 is not empty.\nSo D2 is a balloon.",
      set: [[8,2]] },
    // 16
    { hint: "The room with D2 can not follow the rules with a balloon or an iron ball at D3. So D3 is empty.",
      set: [[13,1]] },
    // 17
    { hint: "The room with D2 can not follow the rules with a balloon or an iron ball at D4. So D4 is empty.",
      set: [[18,1]] },
    // 18
    { hint: "D4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.",
      set: [[23,1]] },
    // 19
    { hint: "Suppose E4 is empty. Then:\nThe room with E4 can not follow the rules with empty at E5. So E5 is a balloon.\nNow E4 over E5 can not be filled by the rules.\nSo E4 is not empty.\nSo E4 is a balloon.",
      set: [[19,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
