// Dosun-Fuwari, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiMDEwNjA2MDYwMDAwMDEwMTAxLi4wMC4uMDEwMjA5MDkwNDA0Li4wMjA5Li4wNDA0MDgwODAzMDMwNC4uMDUwNTA3MDcwNy4uIn19',
  steps: [
    // 1
    { hint: "Suppose B3 is an iron ball. Then:\nThe room with B3 can not follow the rules with an iron ball at B4. So B4 is a balloon.\nNow B3 over B4 can not be filled by the rules.\nSo B3 is not an iron ball.\nSo B3 is a balloon.",
      set: [[13,2]] },
    // 2
    { hint: "The room with B3 can not follow the rules with empty or a balloon at B4. So B4 is an iron ball.",
      set: [[19,3]] },
    // 3
    { hint: "B2 over B3 can not follow the rules with empty or an iron ball at B2. So B2 is a balloon.",
      set: [[7,2]] },
    // 4
    { hint: "B1 over B2 can not follow the rules with empty or an iron ball at B1. So B1 is a balloon.",
      set: [[1,2]] },
    // 5
    { hint: "B4 over B5 can not follow the rules with a balloon at B5. So B5 is an iron ball.",
      set: [[25,3]] },
    // 6
    { hint: "The room with A5 can not follow the rules with empty or an iron ball at A5. So A5 is a balloon.",
      set: [[24,2]] },
    // 7
    { hint: "C4 over C5 can not follow the rules with a balloon at C5. So C5 is an iron ball.",
      set: [[26,3]] },
    // 8
    { hint: "The room with C5 can not follow the rules with empty or an iron ball at D5. So D5 is a balloon.",
      set: [[27,2]] },
    // 9
    { hint: "B5 over B6 can not follow the rules with a balloon at B6. So B6 is an iron ball.",
      set: [[31,3]] },
    // 10
    { hint: "The room with A6 can not follow the rules with empty or an iron ball at A6. So A6 is a balloon.",
      set: [[30,2]] },
    // 11
    { hint: "C5 over C6 can not follow the rules with empty or a balloon at C6. So C6 is an iron ball.",
      set: [[32,3]] },
    // 12
    { hint: "The room with C3 can not follow the rules with empty or an iron ball at D3. So D3 is a balloon.",
      set: [[15,2]] },
    // 13
    { hint: "The room with E1 can not follow the rules with empty or a balloon at F1. So F1 is an iron ball.",
      set: [[5,3]] },
    // 14
    { hint: "Suppose A1 is an iron ball. Then:\nThe room with A1 can not follow the rules with an iron ball at A2. So A2 is empty.\nThe room with A1 can not follow the rules with an iron ball at C2. So C2 is empty.\nThe room with A1 can not follow the rules with an iron ball at A3. So A3 is empty.\nNow A1 over A2 can not be filled by the rules.\nSo A1 is not an iron ball.\nSo A1 is empty.",
      set: [[0,1]] },
    // 15
    { hint: "Suppose C1 is an iron ball. Then:\nThe room with B1 can not follow the rules with an iron ball at D1. So D1 is empty.\nC1 over C2 can not follow the rules with empty at C2. So C2 is an iron ball.\nC2 over C3 can not follow the rules with empty at C3. So C3 is an iron ball.\nC3 over C4 can not follow the rules with empty at C4. So C4 is an iron ball.\nThe room with A1 can not follow the rules with an iron ball at A2. So A2 is empty.\nThe room with A1 can not follow the rules with an iron ball at A3. So A3 is empty.\nNow the room with C3 can not be filled by the rules.\nSo C1 is not an iron ball.\nSo C1 is empty.",
      set: [[2,1]] },
    // 16
    { hint: "The room with B1 can not follow the rules with empty or a balloon at D1. So D1 is an iron ball.",
      set: [[3,3]] },
    // 17
    { hint: "Suppose E1 is empty. Then:\nThe room with E1 can not follow the rules with empty at E2. So E2 is a balloon.\nNow E1 over E2 can not be filled by the rules.\nSo E1 is not empty.\nSo E1 is a balloon.",
      set: [[4,2]] },
    // 18
    { hint: "The room with E1 can not follow the rules with a balloon or an iron ball at E2. So E2 is empty.",
      set: [[10,1]] },
    // 19
    { hint: "E5 over E6 can not follow the rules with an iron ball at E5. So E5 is empty.",
      set: [[28,1]] },
    // 20
    { hint: "E4 over E5 can not follow the rules with an iron ball at E4. So E4 is empty.",
      set: [[22,1]] },
    // 21
    { hint: "E3 over E4 can not follow the rules with an iron ball at E3. So E3 is empty.",
      set: [[16,1]] },
    // 22
    { hint: "E5 over E6 can not follow the rules with a balloon at E6. So E6 is empty.",
      set: [[34,1]] },
    // 23
    { hint: "The room with C6 can not follow the rules with empty or an iron ball at D6. So D6 is a balloon.",
      set: [[33,2]] },
    // 24
    { hint: "Suppose A2 is an iron ball. Then:\nThe room with A1 can not follow the rules with an iron ball at C2. So C2 is empty.\nThe room with A1 can not follow the rules with an iron ball at A3. So A3 is empty.\nNow A2 over A3 can not be filled by the rules.\nSo A2 is not an iron ball.\nSo A2 is empty.",
      set: [[6,1]] },
    // 25
    { hint: "Suppose C2 is an iron ball. Then:\nThe room with A1 can not follow the rules with an iron ball at A3. So A3 is empty.\nC2 over C3 can not follow the rules with empty at C3. So C3 is an iron ball.\nC3 over C4 can not follow the rules with empty at C4. So C4 is an iron ball.\nNow the room with C3 can not be filled by the rules.\nSo C2 is not an iron ball.\nSo C2 is empty.",
      set: [[8,1]] },
    // 26
    { hint: "The room with A1 can not follow the rules with empty or a balloon at A3. So A3 is an iron ball.",
      set: [[12,3]] },
    // 27
    { hint: "Suppose C3 is an iron ball. Then:\nThe room with C3 can not follow the rules with an iron ball at C4. So C4 is empty.\nNow C3 over C4 can not be filled by the rules.\nSo C3 is not an iron ball.\nSo C3 is empty.",
      set: [[14,1]] },
    // 28
    { hint: "The room with C3 can not follow the rules with empty or a balloon at C4. So C4 is an iron ball.",
      set: [[20,3]] },
    // 29
    { hint: "Suppose F3 is an iron ball. Then:\nThe room with E3 can not follow the rules with an iron ball at F4. So F4 is a balloon.\nNow F3 over F4 can not be filled by the rules.\nSo F3 is not an iron ball.\nSo F3 is a balloon.",
      set: [[17,2]] },
    // 30
    { hint: "The room with E3 can not follow the rules with empty or a balloon at F4. So F4 is an iron ball.",
      set: [[23,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
