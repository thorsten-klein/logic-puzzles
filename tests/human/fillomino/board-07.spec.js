// Fillomino, board 07 (size 6, Special rule: only even region sizes), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 7, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAyNjQwNjYwMDAwMDQ2MDI2MDAwMDA2NjAwMDY0MDAwIiwibyI6ImV2ZW4ifX0',
  steps: [
    // 1
    { hint: "The region of 4 at C6 needs more cells, and D6 is its only way out.",
      set: [[33,4]] },
    // 2
    { hint: "The region of 4 at C6 needs more cells, and E6 is its only way out.",
      set: [[34,4]] },
    // 3
    { hint: "Suppose A3 is 2. Then:\nA1 is 6: The region of 6 at A2 needs more cells, and A1 is its only way out.\nNow the region of 2 at A3 can not grow to 2 cells.\nSuppose A3 is 4. Then:\nA1 is 6: The region of 6 at A2 needs more cells, and A1 is its only way out.\nB1 is 6: The region of 6 at A1 needs more cells, and B1 is its only way out.\nC1 is 6: The region of 6 at A1 needs more cells, and C1 is its only way out.\nB5 is 6: The region of 6 at B6 needs 6 cells. Without B5 it can not reach that many, so B5 belongs to it.\nNow the region of 6 at A1 can not grow to 6 cells.\nSuppose A3 is 8. Then:\nA1 is 6: The region of 6 at A2 needs more cells, and A1 is its only way out.\nB1 is 6: The region of 6 at A1 needs more cells, and B1 is its only way out.\nC1 is 6: The region of 6 at A1 needs more cells, and C1 is its only way out.\nC3 is 4: The region of 4 at B2 needs 4 cells. Without C3 it can not reach that many, so C3 belongs to it.\nNow the region of 6 at A1 can not grow to 6 cells.\nSo A3 is 6.",
      set: [[12,6]] },
    // 4
    { hint: "Suppose A4 is 2. Then:\nB5 is 6: The region of 6 at B6 needs 6 cells. Without B5 it can not reach that many, so B5 belongs to it.\nA5 is 6: A5 can only hold 6.\nNow no number fits in A6.\nSuppose A4 is 4. Then:\nA5 is 4: The region of 4 at A4 needs more cells, and A5 is its only way out.\nA6 is 4: The region of 4 at A4 needs 4 cells. Without A6 it can not reach that many, so A6 belongs to it.\nB5 is 4: The region of 4 at A4 needs more cells, and B5 is its only way out.\nNow the region of 6 at B6 can not grow to 6 cells.\nSuppose A4 is 8. Then:\nNow the region of 8 at A4 can not grow to 8 cells.\nSo A4 is 6.",
      set: [[18,6]] },
    // 5
    { hint: "Suppose A5 is 2. Then:\nB3 is 2: The region of 2 at B4 needs more cells, and B3 is its only way out.\nA1 is 6: The region of 6 at A2 needs more cells, and A1 is its only way out.\nB1 is 6: The region of 6 at A1 needs more cells, and B1 is its only way out.\nC1 is 6: The region of 6 at A1 needs more cells, and C1 is its only way out.\nC2 is 4: The region of 4 at B2 needs more cells, and C2 is its only way out.\nC3 is 4: The region of 4 at B2 needs more cells, and C3 is its only way out.\nE4 is 4: The region of 4 at E3 needs more cells, and E4 is its only way out.\nNow the region of 4 at B2 can not grow to 4 cells.\nSuppose A5 is 4. Then:\nNow the region of 4 at A5 can not grow to 4 cells.\nSuppose A5 is 8. Then:\nNow the region of 8 at A5 can not grow to 8 cells.\nSo A5 is 6.",
      set: [[24,6]] },
    // 6
    { hint: "B5 can only hold 2. With 6 it would join a region of the same size next to it and make it too big. For 4 and 8 there is not enough room around it.",
      set: [[25,2]] },
    // 7
    { hint: "The region of 6 at B6 needs more cells, and A6 is its only way out.",
      set: [[30,6]] },
    // 8
    { hint: "Suppose E4 is 2. Then:\nD3 is 4: The region of 4 at E3 needs more cells, and D3 is its only way out.\nC3 is 4: The region of 4 at D3 needs 4 cells. Without C3 it can not reach that many, so C3 belongs to it.\nNow no number fits in B3.\nSuppose E4 is 6. Then:\nD3 is 4: The region of 4 at E3 needs more cells, and D3 is its only way out.\nC3 is 4: The region of 4 at D3 needs 4 cells. Without C3 it can not reach that many, so C3 belongs to it.\nNow no number fits in B3.\nSuppose E4 is 8. Then:\nD3 is 4: The region of 4 at E3 needs more cells, and D3 is its only way out.\nNow the region of 8 at E4 can not grow to 8 cells.\nSo E4 is 4.",
      set: [[22,4]] },
    // 9
    { hint: "Suppose F2 is 2. Then:\nF4 is 6: The region of 6 at F3 needs more cells, and F4 is its only way out.\nF5 is 6: The region of 6 at F3 needs more cells, and F5 is its only way out.\nNow no number fits in E5.\nSuppose F2 is 4. Then:\nNow the region of 4 at F2 can not grow to 4 cells.\nSuppose F2 is 8. Then:\nNow the region of 8 at F2 can not grow to 8 cells.\nSo F2 is 6.",
      set: [[11,6]] },
    // 10
    { hint: "The region of 2 at F1 needs more cells, and E1 is its only way out.",
      set: [[4,2]] },
    // 11
    { hint: "Suppose F6 is 2. Then:\nF5 is 2: The region of 2 at F6 needs more cells, and F5 is its only way out.\nNow the region of 4 at C6 can not grow to 4 cells.\nSuppose F6 is 6. Then:\nF5 is 6: The region of 6 at F6 needs more cells, and F5 is its only way out.\nNow the region of 4 at C6 can not grow to 4 cells.\nSuppose F6 is 8. Then:\nNow the region of 8 at F6 can not grow to 8 cells.\nSo F6 is 4.",
      set: [[35,4]] },
    // 12
    { hint: "Suppose B3 is 2. Then:\nNow the region of 2 at B3 has too many cells.\nSuppose B3 is 6. Then:\nNow the region of 6 at A2 has too many cells.\nSuppose B3 is 8. Then:\nC3 is 8: The region of 8 at B3 needs more cells, and C3 is its only way out.\nC2 is 8: The region of 8 at B3 needs 8 cells. Without C2 it can not reach that many, so C2 belongs to it.\nB1 is 4: The region of 4 at B2 needs more cells, and B1 is its only way out.\nNow the region of 8 at C2 can not grow to 8 cells.\nSo B3 is 4.",
      set: [[13,4]] },
    // 13
    { hint: "Suppose D1 is 2. Then:\nNow the region of 2 at D1 has too many cells.\nSuppose D1 is 4. Then:\nC1 is 4: The region of 4 at D1 needs more cells, and C1 is its only way out.\nC3 is 4: The region of 4 at B2 needs more cells, and C3 is its only way out.\nNow the region of 4 at C1 can not grow to 4 cells.\nSuppose D1 is 8. Then:\nC1 is 8: The region of 8 at D1 needs more cells, and C1 is its only way out.\nC2 is 8: The region of 8 at C1 needs 8 cells. Without C2 it can not reach that many, so C2 belongs to it.\nB1 is 8: The region of 8 at C1 needs 8 cells. Without B1 it can not reach that many, so B1 belongs to it.\nC3 is 4: The region of 4 at B2 needs more cells, and C3 is its only way out.\nNow the region of 8 at B1 can not grow to 8 cells.\nSo D1 is 6.",
      set: [[3,6]] },
    // 14
    { hint: "Suppose D3 is 2. Then:\nD4 is 4: The region of 4 at E3 needs 4 cells. Without D4 it can not reach that many, so D4 belongs to it.\nC3 is 2: The region of 2 at D3 needs more cells, and C3 is its only way out.\nF4 is 4: The region of 4 at E3 needs more cells, and F4 is its only way out.\nNow the region of 6 at C4 can not grow to 6 cells.\nSuppose D3 is 6. Then:\nD4 is 4: The region of 4 at E3 needs 4 cells. Without D4 it can not reach that many, so D4 belongs to it.\nNow the region of 6 at C4 can not grow to 6 cells.\nSuppose D3 is 8. Then:\nNow the region of 8 at D3 can not grow to 8 cells.\nSo D3 is 4.",
      set: [[15,4]] },
    // 15
    { hint: "Suppose E5 is 2. Then:\nF5 is 2: The region of 2 at E5 needs more cells, and F5 is its only way out.\nC3 is 6: The region of 6 at C4 needs 6 cells. Without C3 it can not reach that many, so C3 belongs to it.\nD4 is 4: D4 can only hold 4.\nNow the region of 6 at C3 can not grow to 6 cells.\nSuppose E5 is 4. Then:\nNow the region of 4 at D3 has too many cells.\nSuppose E5 is 8. Then:\nNow the region of 8 at E5 can not grow to 8 cells.\nSo E5 is 6.",
      set: [[28,6]] },
    // 16
    { hint: "Suppose A1 is 2. Then:\nB1 is 2: The region of 2 at A1 needs more cells, and B1 is its only way out.\nC2 is 4: The region of 4 at B2 needs more cells, and C2 is its only way out.\nC1 is 4: The region of 4 at B2 needs more cells, and C1 is its only way out.\nF4 is 6: The region of 6 at D1 needs more cells, and F4 is its only way out.\nNow no number fits in F5.\nSuppose A1 is 6. Then:\nNow the region of 6 at A1 has too many cells.\nSuppose A1 is 8. Then:\nNow the region of 8 at A1 can not grow to 8 cells.\nSo A1 is 4.",
      set: [[0,4]] },
    // 17
    { hint: "The region of 4 at A1 needs more cells, and B1 is its only way out.",
      set: [[1,4]] },
    // 18
    { hint: "Suppose C2 is 4. Then:\nNow the region of 4 at A1 has too many cells.\nSuppose C2 is 6. Then:\nNow no number fits in C1.\nSuppose C2 is 8. Then:\nNow the region of 8 at C2 can not grow to 8 cells.\nSo C2 is 2.",
      set: [[8,2]] },
    // 19
    { hint: "Suppose C1 is 2. Then:\nF4 is 6: The region of 6 at D1 needs more cells, and F4 is its only way out.\nNow no number fits in F5.\nSuppose C1 is 4. Then:\nNow the region of 4 at A1 has too many cells.\nSuppose C1 is 8. Then:\nNow the region of 8 at C1 can not grow to 8 cells.\nSo C1 is 6.",
      set: [[2,6]] },
    // 20
    { hint: "The region of 2 at C2 needs more cells, and C3 is its only way out.",
      set: [[14,2]] },
    // 21
    { hint: "The region of 6 at C4 needs 6 cells. Without F5 it can not reach that many, so F5 belongs to it.",
      set: [[29,6]] },
    // 22
    { hint: "F4 can only hold 4. With 6 it would join a region of the same size next to it and make it too big. For 2 and 8 there is not enough room around it.",
      set: [[23,4]] },
    // 23
    { hint: "The region of 6 at C4 needs more cells, and D4 is its only way out.",
      set: [[21,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
