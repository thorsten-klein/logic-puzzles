// Terra X, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NiwiciI6IjBrMHEwMTBjMDYwNzBqMHUwcjA5MGwwbTBkMG4wczBnMGUwcDBoMGYwczBiMGUwNTBvMDAwaTA4MDgwNDAzMDAwYTB2MDIwdCIsImciOiIuMzE1Li4uLi4uNDUuLi4uMy4uMC4wLjYuNi4uLjIuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1 is 2. Then:\n(35 steps before)\nThe dot at the bottom right of E4 can not follow the rules with 0, 3 or 4 at F4. So F4 is 1.\nThe dot at the bottom right of E4 can not follow the rules with 7 at F5. So F5 is 4.\nThe dot at the bottom right of C5 can not follow the rules with 0 or 6 at D6. So D6 is 3.\nA3 and A4 (side by side) can not follow the rules with 2 at A4. So A4 is 1.\nA4 and A5 (side by side) can not follow the rules with 1 at A5. A5 is 0, 2, 3, 6 or 7.\nB4 and A4 (side by side) can not follow the rules with 1 at B4. So B4 is 0.\nNow the region at D5 and D6 (side by side) can not be filled by the rules.\nSo D1 is not 2.\nSuppose E1 is 4. Then:\nThe dot at the bottom right of E1 can not follow the rules with 2 or 5 at F1. F1 is 3 or 4.\nE1 and F1 (side by side) can not follow the rules with 4 at F1. So F1 is 3.\nF1 and F2 (side by side) can not follow the rules with 3 at F2. So F2 is 2.\nNow the dot at the bottom right of E1 can not be filled by the rules.\nSo E1 is not 4.\nSuppose E1 is 5. Then:\n(18 steps before)\nThe dot at the bottom right of E5 can not follow the rules with 5 at F5. F5 is 3 or 4.\nC2 and B2 (side by side) can not follow the rules with 2 at B2. So B2 is 1.\nB4 and the region at C3 (side by side) can not follow the rules with 0 at B4. B4 is 1, 2 or 3.\nThe dot at the bottom right of A1 can not follow the rules with 1, 2 or 6 at A1. A1 is 3, 4, 5 or 7.\nThe dot at the bottom right of B1 can not follow the rules with 2, 5 or 6 at B1. So B1 is 4.\nThe dot at the bottom right of A2 can not follow the rules with 1 or 2 at A3. So A3 is 3.\nNow the dot at the bottom right of B2 can not be filled by the rules.\nSo E1 is not 5.\nSo E1 is 3.",
      set: [[6,4]] },
    // 2
    { hint: "Suppose F1 is 5. Then:\n(35 steps before)\nThe dot at the bottom right of E4 can not follow the rules with 4 at F4. So F4 is 1.\nThe dot at the bottom right of E4 can not follow the rules with 7 at F5. So F5 is 4.\nThe dot at the bottom right of C5 can not follow the rules with 0 or 6 at D6. So D6 is 3.\nA3 and A4 (side by side) can not follow the rules with 2 at A4. So A4 is 1.\nA4 and A5 (side by side) can not follow the rules with 1 at A5. A5 is 0, 2, 6 or 7.\nB4 and A4 (side by side) can not follow the rules with 1 at B4. So B4 is 0.\nNow the region at D5 and D6 (side by side) can not be filled by the rules.\nSo F1 is not 5.\nSo F1 is 4.",
      set: [[7,5]] },
    // 3
    { hint: "The dot at the bottom right of E1 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at F2. So F2 is 3.",
      set: [[22,4]] },
    // 4
    { hint: "The dot at the bottom right of E2 can not follow the rules with 0, 2, 3, 4, 5, 6 or 7 at the region at E3. So the region at E3 is 1.",
      set: [[14,2]] },
    // 5
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 1, 2, 3, 4, 5 or 7 at D2. So D2 is 6.",
      set: [[9,7]] },
    // 6
    { hint: "The dot at the bottom right of D1 can not follow the rules with 0 at D1. So D1 is 1.",
      set: [[12,2]] },
    // 7
    { hint: "The dot at the bottom right of C1 can not follow the rules with 1, 2, 3, 4, 5, 6 or 7 at C2. So C2 is 0.",
      set: [[27,1]] },
    // 8
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 2, 3 or 4 at the region at C3. So the region at C3 is 1.",
      set: [[28,2]] },
    // 9
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 1, 2 or 4 at B2. So B2 is 3.",
      set: [[30,4]] },
    // 10
    { hint: "The dot at the bottom right of B1 can not follow the rules with 0, 1, 2, 3, 5, 6 or 7 at B1. So B1 is 4.",
      set: [[26,5]] },
    // 11
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at A1. So A1 is 3.",
      set: [[20,4]] },
    // 12
    { hint: "The dot at the bottom right of A2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at A3. So A3 is 1.",
      set: [[13,2]] },
    // 13
    { hint: "Suppose F5 is 5. Then:\nThe dot at the bottom right of E4 can not follow the rules with 4 at F4. F4 is 0 or 2.\nThe dot at the bottom right of E5 can not follow the rules with 4 at the region at D5. So the region at D5 is 2.\nThe region at D5 and C5 (side by side) can not follow the rules with 2 at C5. So C5 is 0.\nThe region at D5 and D6 (side by side) can not follow the rules with 2 at D6. So D6 is 0.\nThe dot at the bottom right of B4 can not follow the rules with 7 at the region at B5. the region at B5 is 6 or 9.\nNow the dot at the bottom right of C4 can not be filled by the rules.\nSo F5 is not 5.\nSo F5 is 3.",
      set: [[4,4]] },
    // 14
    { hint: "The dot at the bottom right of E5 can not follow the rules with 0, 1, 2 or 3 at the region at D5. So the region at D5 is 4.",
      set: [[8,5]] },
    // 15
    { hint: "The dot at the bottom right of C4 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at C5. So C5 is 0.",
      set: [[18,1]] },
    // 16
    { hint: "The dot at the bottom right of E4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F4. So F4 is 2.",
      set: [[5,3]] },
    // 17
    { hint: "The dot at the bottom right of C5 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at D6. So D6 is 2.",
      set: [[31,3]] },
    // 18
    { hint: "Suppose the region at B5 is 9. Then:\nThe dot at the bottom right of A4 can not follow the rules with 3 at A4. So A4 is 0.\nThe dot at the bottom right of A4 can not follow the rules with 3 at B4. So B4 is 0.\nThe dot at the bottom right of A4 can not follow the rules with 4 at A5. So A5 is 1.\nNow B4 and A4 (side by side) can not be filled by the rules.\nSo the region at B5 is not 9.\nSo the region at B5 is 6.",
      set: [[0,7]] },
    // 19
    { hint: "The dot at the bottom right of B4 can not follow the rules with 0, 1 or 2 at B4. So B4 is 3.",
      set: [[15,4]] },
    // 20
    { hint: "The dot at the bottom right of A3 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A4. So A4 is 0.",
      set: [[17,1]] },
    // 21
    { hint: "The dot at the bottom right of A4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at A5. So A5 is 1.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
