// Fillomino, board 06 (size 6, Special rule: only odd region sizes), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAzMTAxMDUwMDAwMDA1MDUwMTAwMzA1MDMxMDMwMDAwMDA1IiwibyI6Im9kZCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C4 is 1. Then:\nNow the region of 1 at C4 has too many cells.\nSuppose C4 is 3. Then:\nD3 is 3: The region of 3 at C4 needs more cells, and D3 is its only way out.\nB1 is 3: The region of 3 at C1 needs 3 cells. Without B1 it can not reach that many, so B1 belongs to it.\nE6 is 3: The region of 3 at E5 needs 3 cells. Without E6 it can not reach that many, so E6 belongs to it.\nF5 is 5: The region of 5 at F6 needs more cells, and F5 is its only way out.\nD6 is 3: The region of 3 at E5 needs more cells, and D6 is its only way out.\nNow no number fits in D5.\nSuppose C4 is 7. Then:\nB4 is 7: The region of 7 at C4 needs more cells, and B4 is its only way out.\nB3 is 7: The region of 7 at B4 needs more cells, and B3 is its only way out.\nA3 is 7: The region of 7 at B3 needs more cells, and A3 is its only way out.\nA2 is 7: The region of 7 at A3 needs more cells, and A2 is its only way out.\nA1 is 7: The region of 7 at A2 needs more cells, and A1 is its only way out.\nB1 is 7: The region of 7 at A1 needs more cells, and B1 is its only way out.\nC2 is 3: The region of 3 at C1 needs more cells, and C2 is its only way out.\nNow the region of 5 at B2 can not grow to 5 cells.\nSuppose C4 is 9. Then:\nNow the region of 9 at C4 can not grow to 9 cells.\nSo C4 is 5.",
      set: [[20,5]] },
    // 2
    { hint: "Suppose B1 is 1. Then:\nC2 is 3: The region of 3 at C1 needs more cells, and C2 is its only way out.\nD2 is 3: The region of 3 at C1 needs more cells, and D2 is its only way out.\nB3 is 5: The region of 5 at B2 needs 5 cells. Without B3 it can not reach that many, so B3 belongs to it.\nE1 is 5: E1 can only hold 5.\nE2 is 5: The region of 5 at E1 needs more cells, and E2 is its only way out.\nF2 is 5: F2 can only hold 5.\nF5 is 5: The region of 5 at F4 needs more cells, and F5 is its only way out.\nNow the region of 5 at E1 can not grow to 5 cells.\nSuppose B1 is 5. Then:\nC2 is 3: The region of 3 at C1 needs more cells, and C2 is its only way out.\nD2 is 3: The region of 3 at C1 needs more cells, and D2 is its only way out.\nE1 is 5: E1 can only hold 5. For 3 there is not enough room around it.\nE2 is 5: The region of 5 at E1 needs more cells, and E2 is its only way out.\nB3 is 5: The region of 5 at C3 needs 5 cells. Without B3 it can not reach that many, so B3 belongs to it.\nF2 is 5: F2 can only hold 5.\nF5 is 5: The region of 5 at F4 needs more cells, and F5 is its only way out.\nNow the region of 5 at E1 can not grow to 5 cells.\nSuppose B1 is 7. Then:\nNow the region of 7 at B1 can not grow to 7 cells.\nSuppose B1 is 9. Then:\nNow the region of 9 at B1 can not grow to 9 cells.\nSo B1 is 3.",
      set: [[1,3]] },
    // 3
    { hint: "Suppose A1 is 1. Then:\nC2 is 3: The region of 3 at B1 needs more cells, and C2 is its only way out.\nB3 is 5: The region of 5 at B2 needs 5 cells. Without B3 it can not reach that many, so B3 belongs to it.\nA2 is 5: A2 can only hold 5.\nNow no number fits in A3.\nSuppose A1 is 5. Then:\nA2 is 5: The region of 5 at A1 needs more cells, and A2 is its only way out.\nA3 is 5: The region of 5 at A1 needs more cells, and A3 is its only way out.\nNow the region of 5 at A1 can not grow to 5 cells.\nSuppose A1 is 7. Then:\nNow the region of 7 at A1 can not grow to 7 cells.\nSuppose A1 is 9. Then:\nNow the region of 9 at A1 can not grow to 9 cells.\nSo A1 is 3.",
      set: [[0,3]] },
    // 4
    { hint: "Suppose A3 is 1. Then:\nNow the region of 1 at A3 has too many cells.\nSuppose A3 is 3. Then:\nB3 is 3: The region of 3 at A3 needs more cells, and B3 is its only way out.\nC2 is 5: The region of 5 at B2 needs 5 cells. Without C2 it can not reach that many, so C2 belongs to it.\nNow the region of 3 at A3 can not grow to 3 cells.\nSuppose A3 is 7. Then:\nNow the region of 7 at A3 can not grow to 7 cells.\nSuppose A3 is 9. Then:\nNow the region of 9 at A3 can not grow to 9 cells.\nSo A3 is 5.",
      set: [[12,5]] },
    // 5
    { hint: "Suppose A2 is 3. Then:\nNow the region of 3 at A1 has too many cells.\nSuppose A2 is 5. Then:\nD3 is 5: The region of 5 at C3 needs 5 cells. Without D3 it can not reach that many, so D3 belongs to it.\nNow the region of 5 at A2 can not grow to 5 cells.\nSuppose A2 is 7. Then:\nNow the region of 7 at A2 can not grow to 7 cells.\nSuppose A2 is 9. Then:\nNow the region of 9 at A2 can not grow to 9 cells.\nSo A2 is 1.",
      set: [[6,1]] },
    // 6
    { hint: "The region of 5 at A3 needs more cells, and B3 is its only way out.",
      set: [[13,5]] },
    // 7
    { hint: "B4 can only hold 3. With 1 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[19,3]] },
    // 8
    { hint: "Suppose A5 is 1. Then:\nNow the region of 1 at A4 has too many cells.\nSuppose A5 is 5. Then:\nB6 is 3: The region of 3 at B4 needs more cells, and B6 is its only way out.\nNow the region of 5 at A5 can not grow to 5 cells.\nSuppose A5 is 7. Then:\nB6 is 3: The region of 3 at B4 needs more cells, and B6 is its only way out.\nNow the region of 7 at A5 can not grow to 7 cells.\nSuppose A5 is 9. Then:\nNow the region of 9 at A5 can not grow to 9 cells.\nSo A5 is 3.",
      set: [[24,3]] },
    // 9
    { hint: "Suppose B6 is 1. Then:\nNow no number fits in A6.\nSuppose B6 is 3. Then:\nNow the region of 3 at B4 has too many cells.\nSuppose B6 is 7. Then:\nNow the region of 7 at B6 can not grow to 7 cells.\nSuppose B6 is 9. Then:\nNow the region of 9 at B6 can not grow to 9 cells.\nSo B6 is 5.",
      set: [[31,5]] },
    // 10
    { hint: "The region of 5 at B6 needs 5 cells. Without C6 it can not reach that many, so C6 belongs to it.",
      set: [[32,5]] },
    // 11
    { hint: "The region of 5 at B6 needs 5 cells. Without D6 it can not reach that many, so D6 belongs to it.",
      set: [[33,5]] },
    // 12
    { hint: "Suppose D5 is 1. Then:\nNow the region of 1 at C5 has too many cells.\nSuppose D5 is 5. Then:\nA6 is 5: The region of 5 at D5 needs more cells, and A6 is its only way out.\nF5 is 5: The region of 5 at F6 needs more cells, and F5 is its only way out.\nE4 is 3: The region of 3 at E5 needs 3 cells. Without E4 it can not reach that many, so E4 belongs to it.\nF3 is 5: The region of 5 at F4 needs more cells, and F3 is its only way out.\nE1 is 3: E1 can only hold 3. For 5 there is not enough room around it.\nE2 is 3: The region of 3 at E1 needs more cells, and E2 is its only way out.\nC2 is 1: C2 can only hold 1.\nD2 is 3: D2 can only hold 3.\n(1 more steps)\nNow no number fits in F2.\nSuppose D5 is 7. Then:\nNow the region of 7 at D5 can not grow to 7 cells.\nSuppose D5 is 9. Then:\nNow the region of 9 at D5 can not grow to 9 cells.\nSo D5 is 3.",
      set: [[27,3]] },
    // 13
    { hint: "The region of 5 at B6 needs 5 cells. Without E6 it can not reach that many, so E6 belongs to it.",
      set: [[34,5]] },
    // 14
    { hint: "F5 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[29,1]] },
    // 15
    { hint: "A6 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[30,1]] },
    // 16
    { hint: "Suppose F2 is 1. Then:\nNow the region of 1 at F1 has too many cells.\nSuppose F2 is 3. Then:\nE2 is 3: The region of 3 at F2 needs 3 cells. Without E2 it can not reach that many, so E2 belongs to it.\nNow the region of 5 at E3 can not grow to 5 cells.\nSuppose F2 is 7. Then:\nF3 is 7: The region of 7 at F2 needs 7 cells. Without F3 it can not reach that many, so F3 belongs to it.\nE2 is 7: The region of 7 at F2 needs more cells, and E2 is its only way out.\nNow the region of 5 at E3 can not grow to 5 cells.\nSuppose F2 is 9. Then:\nNow the region of 9 at F2 can not grow to 9 cells.\nSo F2 is 5.",
      set: [[11,5]] },
    // 17
    { hint: "C2 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[8,1]] },
    // 18
    { hint: "D3 can only hold 1. With 3 and 5 it would join a region of the same size next to it and make it too big. For 7 and 9 there is not enough room around it.",
      set: [[15,1]] },
    // 19
    { hint: "Suppose E1 is 1. Then:\nNow the region of 1 at D1 has too many cells.\nSuppose E1 is 5. Then:\nE2 is 5: The region of 5 at E1 needs more cells, and E2 is its only way out.\nD2 is 5: The region of 5 at E1 needs more cells, and D2 is its only way out.\nNow the region of 5 at F4 can not grow to 5 cells.\nSuppose E1 is 7. Then:\nNow the region of 7 at E1 can not grow to 7 cells.\nSuppose E1 is 9. Then:\nNow the region of 9 at E1 can not grow to 9 cells.\nSo E1 is 3.",
      set: [[4,3]] },
    // 20
    { hint: "The region of 3 at E1 needs more cells, and E2 is its only way out.",
      set: [[10,3]] },
    // 21
    { hint: "The region of 3 at E1 needs more cells, and D2 is its only way out.",
      set: [[9,3]] },
    // 22
    { hint: "The region of 5 at F2 needs more cells, and F3 is its only way out.",
      set: [[17,5]] },
    // 23
    { hint: "The region of 5 at F2 needs more cells, and E4 is its only way out.",
      set: [[22,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
