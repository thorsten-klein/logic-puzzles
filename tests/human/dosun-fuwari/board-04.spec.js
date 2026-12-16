// Dosun-Fuwari, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiMDUwMDAwMDAwMC4uMDUwMjAwMDgwODA4MDIwMjAyLi4wODA4Li4uLjAyMDEwNy4uMDYwNDA0MDEwNzA3MDYuLjAxMDEwMzAzIn19',
  steps: [
    // 1
    { hint: "Suppose A1 is an iron ball. Then:\nThe room with A1 can not follow the rules with an iron ball at A2. So A2 is a balloon.\nNow A1 over A2 can not be filled by the rules.\nSo A1 is not an iron ball.\nSo A1 is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "The room with A1 can not follow the rules with empty or a balloon at A2. So A2 is an iron ball.",
      set: [[6,3]] },
    // 3
    { hint: "A2 over A3 can not follow the rules with empty or a balloon at A3. So A3 is an iron ball.",
      set: [[12,3]] },
    // 4
    { hint: "Suppose C1 is a balloon. Then:\n(13 steps before)\nE4 over E5 can not follow the rules with a balloon at E5. E5 is empty or an iron ball.\nC5 over C6 can not follow the rules with empty or a balloon at C6. So C6 is an iron ball.\nE5 over E6 can not follow the rules with a balloon at E6. So E6 is an iron ball.\nThe room with D4 can not follow the rules with an iron ball at D4. D4 is empty or a balloon.\nThe room with D4 can not follow the rules with an iron ball at D5. D5 is empty or a balloon.\nThe room with D4 can not follow the rules with an iron ball at D6. D6 is empty or a balloon.\nNow the room with B2 can not be filled by the rules.\nSo C1 is not a balloon.\nSo C1 is empty.",
      set: [[2,1]] },
    // 5
    { hint: "C2 over C3 can not follow the rules with an iron ball at C2. So C2 is empty.",
      set: [[8,1]] },
    // 6
    { hint: "C2 over C3 can not follow the rules with a balloon at C3. So C3 is empty.",
      set: [[14,1]] },
    // 7
    { hint: "C3 over C4 can not follow the rules with a balloon at C4. So C4 is empty.",
      set: [[20,1]] },
    // 8
    { hint: "C4 over C5 can not follow the rules with a balloon at C5. So C5 is an iron ball.",
      set: [[26,3]] },
    // 9
    { hint: "The room with B5 can not follow the rules with empty or an iron ball at B5. So B5 is a balloon.",
      set: [[25,2]] },
    // 10
    { hint: "C5 over C6 can not follow the rules with empty or a balloon at C6. So C6 is an iron ball.",
      set: [[32,3]] },
    // 11
    { hint: "Suppose B1 is empty. Then:\nThe room with B1 can not follow the rules with empty at D1. D1 is a balloon or an iron ball.\nThe room with B1 can not follow the rules with empty at E1. E1 is a balloon or an iron ball.\nB1 over B2 can not follow the rules with a balloon at B2. So B2 is empty.\nB2 over B3 can not follow the rules with a balloon at B3. So B3 is empty.\nNow the room with B2 can not be filled by the rules.\nSo B1 is not empty.\nSo B1 is a balloon.",
      set: [[1,2]] },
    // 12
    { hint: "E5 over E6 can not follow the rules with a balloon at E6. So E6 is an iron ball.",
      set: [[34,3]] },
    // 13
    { hint: "The room with E6 can not follow the rules with empty or an iron ball at F6. So F6 is a balloon.",
      set: [[35,2]] },
    // 14
    { hint: "F5 over F6 can not follow the rules with empty or an iron ball at F5. So F5 is a balloon.",
      set: [[29,2]] },
    // 15
    { hint: "Suppose D1 is empty. Then:\nThe room with B1 can not follow the rules with empty at E1. So E1 is an iron ball.\nE1 over E2 can not follow the rules with empty at E2. So E2 is an iron ball.\nE2 over E3 can not follow the rules with empty at E3. So E3 is an iron ball.\nE3 over E4 can not follow the rules with empty at E4. So E4 is an iron ball.\nE4 over E5 can not follow the rules with empty at E5. So E5 is an iron ball.\nNow the room with E4 can not be filled by the rules.\nSo D1 is not empty.\nSo D1 is an iron ball.",
      set: [[3,3]] },
    // 16
    { hint: "The room with B1 can not follow the rules with a balloon or an iron ball at E1. So E1 is empty.",
      set: [[4,1]] },
    // 17
    { hint: "D1 over D2 can not follow the rules with empty or a balloon at D2. So D2 is an iron ball.",
      set: [[9,3]] },
    // 18
    { hint: "E1 over E2 can not follow the rules with a balloon at E2. So E2 is empty.",
      set: [[10,1]] },
    // 19
    { hint: "E2 over E3 can not follow the rules with a balloon at E3. So E3 is empty.",
      set: [[16,1]] },
    // 20
    { hint: "Suppose B2 is empty. Then:\nThe room with B2 can not follow the rules with empty at B3. So B3 is a balloon.\nNow B2 over B3 can not be filled by the rules.\nSo B2 is not empty.\nSo B2 is a balloon.",
      set: [[7,2]] },
    // 21
    { hint: "The room with B2 can not follow the rules with a balloon or an iron ball at B3. So B3 is empty.",
      set: [[13,1]] },
    // 22
    { hint: "Suppose F2 is empty. Then:\nThe room with D2 can not follow the rules with empty at F3. So F3 is a balloon.\nNow F2 over F3 can not be filled by the rules.\nSo F2 is not empty.\nSo F2 is a balloon.",
      set: [[11,2]] },
    // 23
    { hint: "The room with D2 can not follow the rules with a balloon or an iron ball at F3. So F3 is empty.",
      set: [[17,1]] },
    // 24
    { hint: "Suppose D4 is empty. Then:\nD4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.\nD5 over D6 can not follow the rules with a balloon at D6. So D6 is empty.\nNow the room with D4 can not be filled by the rules.\nSo D4 is not empty.\nSo D4 is a balloon.",
      set: [[21,2]] },
    // 25
    { hint: "The room with D4 can not follow the rules with a balloon or an iron ball at D5. So D5 is empty.",
      set: [[27,1]] },
    // 26
    { hint: "The room with D4 can not follow the rules with a balloon or an iron ball at D6. So D6 is empty.",
      set: [[33,1]] },
    // 27
    { hint: "Suppose E4 is an iron ball. Then:\nThe room with E4 can not follow the rules with an iron ball at E5. So E5 is empty.\nNow E4 over E5 can not be filled by the rules.\nSo E4 is not an iron ball.\nSo E4 is empty.",
      set: [[22,1]] },
    // 28
    { hint: "The room with E4 can not follow the rules with empty or a balloon at E5. So E5 is an iron ball.",
      set: [[28,3]] },
    // 29
    { hint: "Suppose A5 is an iron ball. Then:\nThe room with A5 can not follow the rules with an iron ball at A6. So A6 is a balloon.\nNow A5 over A6 can not be filled by the rules.\nSo A5 is not an iron ball.\nSo A5 is a balloon.",
      set: [[24,2]] },
    // 30
    { hint: "The room with A5 can not follow the rules with empty or a balloon at A6. So A6 is an iron ball.",
      set: [[30,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
