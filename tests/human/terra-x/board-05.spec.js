// Terra X, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NywiciI6IjByMHMweDBiMTMwaTB5MDYwcTBwMDUwMzAzMGoxMjB1MHAwdDA0MTYwNzE1MDkwMjBsMDAwdjBmMG8wZzBtMDEwYTExMGYxNDBrMTcwZTB3MG4wYzB6MGQwZDBoMTAwODBjIiwiZyI6Ii4uLi4uMC4yLi4uLi4uLi4uLi4uLi4xLjUuMS4uMS4uLjYyNjcuLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The dot at the bottom right of B1 can not follow the rules with 2 at the region at C2. So the region at C2 is 3.",
      set: [[25,4]] },
    // 2
    { hint: "The dot at the bottom right of B1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at B1. So B1 is 0.",
      set: [[28,1]] },
    // 3
    { hint: "The dot at the bottom right of C1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D1. So D1 is 1.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose D5 is 5. Then:\n(19 steps before)\nThe dot at the bottom right of A6 can not follow the rules with 3 or 4 at A6. A6 is 0, 1 or 2.\nThe dot at the bottom right of A6 can not follow the rules with 4 at B6. B6 is 1, 2 or 3.\nThe dot at the bottom right of A6 can not follow the rules with 4 at the region at B7. the region at B7 is 1, 2 or 3.\nThe dot at the bottom right of C6 can not follow the rules with 0 at D7. D7 is 1, 2 or 3.\nThe dot at the bottom right of D6 can not follow the rules with 3 at E6. E6 is 0, 1 or 2.\nC4 and B4 (side by side) can not follow the rules with 2 at B4. B4 is 1, 3 or 5.\nNow C4 and D4 (side by side) can not be filled by the rules.\nSo D5 is not 5.\nSuppose D5 is 7. Then:\n(1 steps before)\nThe dot at the bottom right of C4 can not follow the rules with 4 or 6 at D4. D4 is 0 or 2.\nThe dot at the bottom right of D4 can not follow the rules with 4, 5, 6 or 7 at E4. E4 is 0, 1, 2 or 3.\nThe dot at the bottom right of D4 can not follow the rules with 4, 5, 6 or 7 at E5. E5 is 0, 1, 2 or 3.\nThe dot at the bottom right of C5 can not follow the rules with 3, 4, 5 or 6 at C6. So C6 is 2.\nThe dot at the bottom right of C5 can not follow the rules with 1, 2 or 3 at D6. So D6 is 0.\nThe dot at the bottom right of E5 can not follow the rules with 0 at F5. F5 is 1, 2, 3, 4, 5, 6, 7, 8 or 9.\nNow the dot at the bottom right of C6 can not be filled by the rules.\nSo D5 is not 7.\nSo D5 is 3.",
      set: [[1,4]] },
    // 5
    { hint: "Suppose C4 is 2. Then:\n(9 steps before)\nThe dot at the bottom right of A5 can not follow the rules with 4 at A6. A6 is 0, 1, 2 or 3.\nThe dot at the bottom right of A5 can not follow the rules with 4 at B6. B6 is 0, 1, 2 or 3.\nThe dot at the bottom right of D5 can not follow the rules with 0 or 1 at D6. So D6 is 2.\nThe dot at the bottom right of D5 can not follow the rules with 0, 1 or 2 at E6. So E6 is 3.\nThe dot at the bottom right of E5 can not follow the rules with 0, 1, 6 or 7 at F5. F5 is 2, 3, 4 or 5.\nThe dot at the bottom right of F5 can not follow the rules with 9 at the region at G6. the region at G6 is 0, 1, 2, 3, 4, 5, 6, 7 or 8.\nNow the dot at the bottom right of D6 can not be filled by the rules.\nSo C4 is not 2.\nSuppose C4 is 6. Then:\n(22 steps before)\nThe dot at the bottom right of B5 can not follow the rules with 5 at C6. So C6 is 4.\nThe dot at the bottom right of C5 can not follow the rules with 1 at D6. So D6 is 2.\nThe dot at the bottom right of D5 can not follow the rules with 6 at E5. E5 is 4 or 5.\nThe dot at the bottom right of E5 can not follow the rules with 0 at F5. F5 is 1, 2, 3, 4 or 5.\nThe dot at the bottom right of F5 can not follow the rules with 7 at the region at G6. the region at G6 is 0, 1, 2, 3, 4, 5 or 6.\nThe dot at the bottom right of A6 can not follow the rules with 2 at the region at B7. So the region at B7 is 1.\nNow the dot at the bottom right of C6 can not be filled by the rules.\nSo C4 is not 6.\nSo C4 is 4.",
      set: [[2,5]] },
    // 6
    { hint: "The dot at the bottom right of C3 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 2.",
      set: [[21,3]] },
    // 7
    { hint: "Suppose A4 is 2. Then:\nThe dot at the bottom right of A3 can not follow the rules with 9 at A3. A3 is 3, 5 or 7.\nThe dot at the bottom right of A4 can not follow the rules with 3 at B4. So B4 is 1.\nThe dot at the bottom right of A4 can not follow the rules with 4 at B5. So B5 is 2.\nNow the dot at the bottom right of B4 can not be filled by the rules.\nSo A4 is not 2.\nSo A4 is 0.",
      set: [[41,1]] },
    // 8
    { hint: "Suppose B4 is 3. Then:\n(10 steps before)\nThe dot at the bottom right of A2 can not follow the rules with 5 at A3. So A3 is 7.\nThe dot at the bottom right of A5 can not follow the rules with 1 at A6. So A6 is 0.\nThe dot at the bottom right of B5 can not follow the rules with 5 at C6. So C6 is 4.\nThe dot at the bottom right of C5 can not follow the rules with 1 at D6. So D6 is 2.\nThe dot at the bottom right of E5 can not follow the rules with 0 at F5. F5 is 1, 2, 3, 4, 5 or 6.\nThe dot at the bottom right of A6 can not follow the rules with 2 at the region at B7. So the region at B7 is 1.\nNow the dot at the bottom right of C6 can not be filled by the rules.\nSo B4 is not 3.\nSo B4 is 1.",
      set: [[9,2]] },
    // 9
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at B3. So B3 is 2.",
      set: [[30,3]] },
    // 10
    { hint: "The dot at the bottom right of A3 can not follow the rules with 0, 1, 2, 3, 4, 5 or 6 at A3. So A3 is 7.",
      set: [[38,8]] },
    // 11
    { hint: "The dot at the bottom right of A2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 0.",
      set: [[6,1]] },
    // 12
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at A1. So A1 is 9.",
      set: [[27,10]] },
    // 13
    { hint: "The dot at the bottom right of A4 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B5. So B5 is 4.",
      set: [[16,5]] },
    // 14
    { hint: "Suppose D6 is 1. Then:\n(19 steps before)\nB6 and A6 (side by side) can not follow the rules with 0 at A6. So A6 is 1.\nThe dot at the bottom right of D4 can not follow the rules with 0 at E4. So E4 is 1.\nThe dot at the bottom right of E4 can not follow the rules with 0, 1, 3 or 4 at F4. So F4 is 2.\nThe dot at the bottom right of E5 can not follow the rules with 0 at F6. So F6 is 1.\nThe dot at the bottom right of F5 can not follow the rules with 7 at the region at G4. the region at G4 is 0, 1, 4, 5 or 6.\nThe dot at the bottom right of F5 can not follow the rules with 3, 4 or 7 at the region at G6. the region at G6 is 0, 1, 2, 5 or 6.\nNow the dot at the bottom right of A6 can not be filled by the rules.\nSo D6 is not 1.\nSo D6 is 2.",
      set: [[14,3]] },
    // 15
    { hint: "The dot at the bottom right of C5 can not follow the rules with 5 at C6. So C6 is 4.",
      set: [[43,5]] },
    // 16
    { hint: "The dot at the bottom right of B5 can not follow the rules with 0 at B6. So B6 is 1.",
      set: [[20,2]] },
    // 17
    { hint: "The dot at the bottom right of A5 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A6. So A6 is 0.",
      set: [[40,1]] },
    // 18
    { hint: "The dot at the bottom right of A6 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at the region at B7. So the region at B7 is 3.",
      set: [[13,4]] },
    // 19
    { hint: "The dot at the bottom right of C6 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D7. So D7 is 1.",
      set: [[17,2]] },
    // 20
    { hint: "The dot at the bottom right of D6 can not follow the rules with 1, 2, 3, 4 or 5 at E6. So E6 is 0.",
      set: [[32,1]] },
    // 21
    { hint: "The dot at the bottom right of D5 can not follow the rules with 0, 1, 2, 3 or 4 at E5. So E5 is 5.",
      set: [[10,6]] },
    // 22
    { hint: "The dot at the bottom right of D4 can not follow the rules with 1, 2, 3, 4, 5 or 6 at E4. So E4 is 0.",
      set: [[0,1]] },
    // 23
    { hint: "The dot at the bottom right of D3 can not follow the rules with 1, 2, 3, 4, 5, 6, 8 or 9 at E3. So E3 is 7.",
      set: [[4,8]] },
    // 24
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7 or 8 at the region at E2. So the region at E2 is 2.",
      set: [[3,3]] },
    // 25
    { hint: "The dot at the bottom right of D1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at E1. So E1 is 7.",
      set: [[39,8]] },
    // 26
    { hint: "Suppose F7 is 0. Then:\n(1 steps before)\nF6 and F5 (side by side) can not follow the rules with 3 at F5. So F5 is 2.\nF7 and the region at G6 (side by side) can not follow the rules with 0 at the region at G6. the region at G6 is 1 or 2.\nThe dot at the bottom right of E4 can not follow the rules with 2 at F4. So F4 is 3.\nThe dot at the bottom right of F5 can not follow the rules with 5 or 6 at the region at G4. So the region at G4 is 4.\nThe dot at the bottom right of F5 can not follow the rules with 2 at the region at G6. So the region at G6 is 1.\nThe dot at the bottom right of E3 can not follow the rules with 1 at F3. So F3 is 0.\nNow the dot at the bottom right of F3 can not be filled by the rules.\nSo F7 is not 0.\nSo F7 is 1.",
      set: [[8,2]] },
    // 27
    { hint: "The dot at the bottom right of E6 can not follow the rules with 0, 1 or 3 at F6. So F6 is 2.",
      set: [[23,3]] },
    // 28
    { hint: "The dot at the bottom right of E5 can not follow the rules with 2, 4 or 5 at F5. So F5 is 3.",
      set: [[37,4]] },
    // 29
    { hint: "The dot at the bottom right of E4 can not follow the rules with 0, 1 or 3 at F4. So F4 is 2.",
      set: [[31,3]] },
    // 30
    { hint: "The dot at the bottom right of E3 can not follow the rules with 0, 2, 3, 4, 5 or 6 at F3. So F3 is 1.",
      set: [[42,2]] },
    // 31
    { hint: "The dot at the bottom right of F2 can not follow the rules with 0, 1, 2, 3, 4 or 6 at G2. So G2 is 5.",
      set: [[19,6]] },
    // 32
    { hint: "The dot at the bottom right of F1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at F1. So F1 is 1.",
      set: [[18,2]] },
    // 33
    { hint: "The dot at the bottom right of F3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at the region at G4. So the region at G4 is 5.",
      set: [[15,6]] },
    // 34
    { hint: "The dot at the bottom right of F5 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at G6. So the region at G6 is 0.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
