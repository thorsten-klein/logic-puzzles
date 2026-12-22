// Terra X, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NSwiciI6IjA4MDEwZjBpMDkwZzA0MDAwMjBhMDUwNDA3MDIwYTA1MGUwNjBiMGQwYzBlMDYwMzBoIiwiZyI6IjUuLi4uMzEuNjguLjAuLi4uMi4ifX0',
  steps: [
    // 1
    { hint: "Suppose the region at D2 is 0. Then:\n(11 steps before)\nThe dot at the bottom right of B1 can not follow the rules with 4 at the region at B2. the region at B2 is 0, 1 or 2.\nThe dot at the bottom right of D1 can not follow the rules with 2 at D1. So D1 is 1.\nThe dot at the bottom right of B3 can not follow the rules with 8 or 9 at the region at B4. the region at B4 is 2, 4, 5, 6 or 7.\nThe dot at the bottom right of C3 can not follow the rules with 2 at C3. C3 is 4, 6 or 7.\nThe dot at the bottom right of D3 can not follow the rules with 2 or 5 at D4. So D4 is 3.\nThe dot at the bottom right of D3 can not follow the rules with 3 or 5 at E4. So E4 is 6.\nNow the dot at the bottom right of D4 can not be filled by the rules.\nSo the region at D2 is not 0.\nSuppose the region at D2 is 1. Then:\n(5 steps before)\nThe dot at the bottom right of D4 can not follow the rules with 7 or 8 at D5. D5 is 0, 3, 4, 5 or 6.\nThe region at D2 and D1 (side by side) can not follow the rules with 1 at D1. So D1 is 0.\nThe region at D2 and the region at E2 (side by side) can not follow the rules with 1 at the region at E2. So the region at E2 is 0.\nThe region at E2 and E4 (side by side) can not follow the rules with 0 at E4. E4 is 1, 3, 4 or 6.\nThe dot at the bottom right of B1 can not follow the rules with 3 at B1. B1 is 0, 1 or 2.\nThe dot at the bottom right of C1 can not follow the rules with 3 at C1. So C1 is 4.\nNow the dot at the bottom right of D1 can not be filled by the rules.\nSo the region at D2 is not 1.\nSo the region at D2 is 2.",
      set: [[2,3]] },
    // 2
    { hint: "The dot at the bottom right of D1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at E2. So the region at E2 is 0.",
      set: [[10,1]] },
    // 3
    { hint: "The dot at the bottom right of D1 can not follow the rules with 1, 2 or 3 at D1. So D1 is 0.",
      set: [[18,1]] },
    // 4
    { hint: "The dot at the bottom right of C1 can not follow the rules with 0, 1, 2, 4 or 5 at C1. So C1 is 3.",
      set: [[15,4]] },
    // 5
    { hint: "Suppose B1 is 0. Then:\n(3 steps before)\nThe dot at the bottom right of B3 can not follow the rules with 4 or 7 at C3. C3 is 0 or 3.\nThe dot at the bottom right of B3 can not follow the rules with 2, 5, 6, 8 or 9 at the region at B4. the region at B4 is 4 or 7.\nThe dot at the bottom right of C3 can not follow the rules with 0 or 3 at D4. D4 is 4 or 7.\nThe dot at the bottom right of D3 can not follow the rules with 5 or 8 at E4. E4 is 1 or 4.\nThe dot at the bottom right of D4 can not follow the rules with 4 or 7 at D5. D5 is 0 or 3.\nThe region at B2 and A2 (side by side) can not follow the rules with 2 at A2. So A2 is 4.\nNow the dot at the bottom right of A1 can not be filled by the rules.\nSo B1 is not 0.\nSuppose B1 is 1. Then:\n(1 steps before)\nThe dot at the bottom right of A1 can not follow the rules with 0 at the region at B2. So the region at B2 is 1.\nThe dot at the bottom right of B3 can not follow the rules with 7 at C3. C3 is 0, 3 or 4.\nThe dot at the bottom right of B3 can not follow the rules with 2, 6 or 9 at the region at B4. the region at B4 is 4, 5 or 8.\nThe dot at the bottom right of C3 can not follow the rules with 0 at D4. D4 is 3, 4 or 7.\nThe dot at the bottom right of D3 can not follow the rules with 8 at E4. E4 is 1, 4 or 5.\nThe dot at the bottom right of D4 can not follow the rules with 7 at D5. D5 is 0, 3 or 4.\nNow B1 and the region at B2 (side by side) can not be filled by the rules.\nSo B1 is not 1.\nSo B1 is 2.",
      set: [[1,3]] },
    // 6
    { hint: "The dot at the bottom right of B1 can not follow the rules with 1 or 2 at the region at B2. So the region at B2 is 0.",
      set: [[4,1]] },
    // 7
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 2.",
      set: [[16,3]] },
    // 8
    { hint: "Suppose D5 is 3. Then:\nThe dot at the bottom right of D4 can not follow the rules with 3 or 4 at D4. So D4 is 0.\nThe dot at the bottom right of D4 can not follow the rules with 4 or 8 at E4. So E4 is 5.\nThe dot at the bottom right of C3 can not follow the rules with 3 or 4 at C3. So C3 is 7.\nNow the dot at the bottom right of D3 can not be filled by the rules.\nSo D5 is not 3.\nSuppose D5 is 4. Then:\nThe dot at the bottom right of D4 can not follow the rules with 3 or 4 at D4. So D4 is 0.\nThe dot at the bottom right of D4 can not follow the rules with 5 or 8 at E4. So E4 is 4.\nThe dot at the bottom right of C3 can not follow the rules with 3 or 4 at C3. So C3 is 7.\nNow the dot at the bottom right of D3 can not be filled by the rules.\nSo D5 is not 4.\nSo D5 is 0.",
      set: [[3,1]] },
    // 9
    { hint: "Suppose C3 is 3. Then:\nThe dot at the bottom right of B3 can not follow the rules with 5 at the region at B4. So the region at B4 is 6.\nThe dot at the bottom right of C3 can not follow the rules with 3 at D4. So D4 is 4.\nThe dot at the bottom right of D3 can not follow the rules with 5 at E4. So E4 is 4.\nNow D4 and E4 (side by side) can not be filled by the rules.\nSo C3 is not 3.\nSo C3 is 4.",
      set: [[7,5]] },
    // 10
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at the region at B4. So the region at B4 is 5.",
      set: [[14,6]] },
    // 11
    { hint: "The dot at the bottom right of C3 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 3.",
      set: [[11,4]] },
    // 12
    { hint: "The dot at the bottom right of D3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at E4. So E4 is 5.",
      set: [[13,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
