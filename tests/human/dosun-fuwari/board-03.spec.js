// Dosun-Fuwari, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiLi4wNTA1Li4wMDAyMDIwMzAwMDAwMjAzMDMuLjAxMDIuLi4uMDEwMTA0MDQuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a balloon. Then:\nThe room with B1 can not follow the rules with a balloon at C1. So C1 is an iron ball.\nC1 over C2 can not follow the rules with empty or a balloon at C2. So C2 is an iron ball.\nC2 over C3 can not follow the rules with empty or a balloon at C3. So C3 is an iron ball.\nNow the room with C2 can not be filled by the rules.\nSo B1 is not a balloon.\nSo B1 is an iron ball.",
      set: [[1,3]] },
    // 2
    { hint: "The room with B1 can not follow the rules with empty or an iron ball at C1. So C1 is a balloon.",
      set: [[2,2]] },
    // 3
    { hint: "B1 over B2 can not follow the rules with empty or a balloon at B2. So B2 is an iron ball.",
      set: [[6,3]] },
    // 4
    { hint: "B2 over B3 can not follow the rules with empty or a balloon at B3. So B3 is an iron ball.",
      set: [[11,3]] },
    // 5
    { hint: "Suppose A2 is empty. Then:\nA2 over A3 can not follow the rules with a balloon at A3. So A3 is empty.\nA3 over A4 can not follow the rules with a balloon at A4. So A4 is empty.\nA4 over A5 can not follow the rules with a balloon at A5. So A5 is an iron ball.\nNow the room with A2 can not be filled by the rules.\nSo A2 is not empty.\nSo A2 is a balloon.",
      set: [[5,2]] },
    // 6
    { hint: "The room with A2 can not follow the rules with a balloon or an iron ball at A3. So A3 is empty.",
      set: [[10,1]] },
    // 7
    { hint: "The room with A2 can not follow the rules with a balloon or an iron ball at A4. So A4 is empty.",
      set: [[15,1]] },
    // 8
    { hint: "A4 over A5 can not follow the rules with a balloon at A5. So A5 is an iron ball.",
      set: [[20,3]] },
    // 9
    { hint: "The room with A5 can not follow the rules with empty or an iron ball at B5. So B5 is a balloon.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose C2 is empty. Then:\nThe room with C2 can not follow the rules with empty at C3. So C3 is a balloon.\nNow C2 over C3 can not be filled by the rules.\nSo C2 is not empty.\nSo C2 is a balloon.",
      set: [[7,2]] },
    // 11
    { hint: "The room with C2 can not follow the rules with a balloon or an iron ball at C3. So C3 is empty.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose E1 is empty. Then:\nThe room with E1 can not follow the rules with empty at D2. D2 is a balloon or an iron ball.\nThe room with E1 can not follow the rules with empty at E2. E2 is a balloon or an iron ball.\nE1 over E2 can not follow the rules with a balloon at E2. So E2 is an iron ball.\nE2 over E3 can not follow the rules with empty or a balloon at E3. So E3 is an iron ball.\nE3 over E4 can not follow the rules with empty or a balloon at E4. So E4 is an iron ball.\nThe room with E1 can not follow the rules with an iron ball at D2. So D2 is a balloon.\nNow the room with E3 can not be filled by the rules.\nSo E1 is not empty.\nSuppose E1 is an iron ball. Then:\nThe room with E1 can not follow the rules with an iron ball at D2. D2 is empty or a balloon.\nThe room with E1 can not follow the rules with an iron ball at E2. E2 is empty or a balloon.\nNow E1 over E2 can not be filled by the rules.\nSo E1 is not an iron ball.\nSo E1 is a balloon.",
      set: [[4,2]] },
    // 13
    { hint: "The room with E3 can not follow the rules with empty or an iron ball at D4. So D4 is a balloon.",
      set: [[18,2]] },
    // 14
    { hint: "Suppose D2 is empty. Then:\nThe room with E1 can not follow the rules with empty at E2. So E2 is an iron ball.\nE2 over E3 can not follow the rules with empty at E3. So E3 is an iron ball.\nE3 over E4 can not follow the rules with empty at E4. So E4 is an iron ball.\nNow the room with E3 can not be filled by the rules.\nSo D2 is not empty.\nSo D2 is an iron ball.",
      set: [[8,3]] },
    // 15
    { hint: "The room with E1 can not follow the rules with a balloon or an iron ball at E2. So E2 is empty.",
      set: [[9,1]] },
    // 16
    { hint: "Suppose E3 is an iron ball. Then:\nThe room with E3 can not follow the rules with an iron ball at E4. So E4 is empty.\nNow E3 over E4 can not be filled by the rules.\nSo E3 is not an iron ball.\nSo E3 is empty.",
      set: [[14,1]] },
    // 17
    { hint: "The room with E3 can not follow the rules with empty or a balloon at E4. So E4 is an iron ball.",
      set: [[19,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
