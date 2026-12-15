// Trinudo, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAwMDAyMDAwMDAyMzAxMzEwMjMwMDAwMDAwMzMwMDMwMDIwMjAwMzAwMDEwMDAxMDAwMDAwMTMwMjAzMDAwMDIwMDAwMDEwMzIwMzAwMDIwMCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 3 at I3 needs more cells, and H3 is its only way out.",
      set: [[25,3]] },
    // 2
    { hint: "Suppose H4 is 2. Then:\nNow the region of 2 at G4 has too many cells.\nSuppose H4 is 3. Then:\nI5 is 2: The region of 2 at I4 needs more cells, and I5 is its only way out.\nNow no number fits in H5.\nSo H4 is 1.",
      set: [[34,1]] },
    // 3
    { hint: "The region of 2 at I4 needs more cells, and I5 is its only way out.",
      set: [[44,2]] },
    // 4
    { hint: "H5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[43,3]] },
    // 5
    { hint: "The region of 3 at H5 needs more cells, and H6 is its only way out.",
      set: [[52,3]] },
    // 6
    { hint: "Suppose G6 is 1. Then:\nNow the region of 1 at G5 has too many cells.\nSuppose G6 is 2. Then:\nH7 is 3: The region of 3 at H5 needs more cells, and H7 is its only way out.\nNow no number fits in I7.\nSo G6 is 3.",
      set: [[51,3]] },
    // 7
    { hint: "G7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[60,2]] },
    // 8
    { hint: "Suppose I7 is 1. Then:\nNow the region of 1 at I6 has too many cells.\nSuppose I7 is 2. Then:\nF7 is 2: The region of 2 at G7 needs more cells, and F7 is its only way out.\nNow the region of 2 at I7 can not grow to 2 cells.\nSo I7 is 3.",
      set: [[62,3]] },
    // 9
    { hint: "Suppose H8 is 1. Then:\nNow the region of 1 at G8 has too many cells.\nSuppose H8 is 2. Then:\nF7 is 2: The region of 2 at G7 needs more cells, and F7 is its only way out.\nNow the region of 2 at H8 can not grow to 2 cells.\nSo H8 is 3.",
      set: [[70,3]] },
    // 10
    { hint: "Suppose H9 is 1. Then:\nNow no number fits in I9.\nSuppose H9 is 3. Then:\nNow the region of 3 at I7 has too many cells.\nSo H9 is 2.",
      set: [[79,2]] },
    // 11
    { hint: "I9 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[80,1]] },
    // 12
    { hint: "Suppose B7 is 1. Then:\nNow the region of 1 at B6 has too many cells.\nSuppose B7 is 2. Then:\nA6 is 3: The region of 3 at A7 needs more cells, and A6 is its only way out.\nC6 is 3: C6 can only hold 3.\nNow the region of 3 at A6 can not grow to 3 cells.\nSo B7 is 3.",
      set: [[55,3]] },
    // 13
    { hint: "Suppose G1 is 1. Then:\nNow the region of 1 at G1 has too many cells.\nSuppose G1 is 2. Then:\nD1 is 2: The region of 2 at E1 needs more cells, and D1 is its only way out.\nH1 is 2: The region of 2 at G1 needs more cells, and H1 is its only way out.\nF3 is 3: The region of 3 at F2 needs 3 cells. Without F3 it can not reach that many, so F3 belongs to it.\nNow the region of 2 at I2 can not grow to 2 cells.\nSo G1 is 3.",
      set: [[6,3]] },
    // 14
    { hint: "Suppose F3 is 2. Then:\nF1 is 3: The region of 3 at F2 needs more cells, and F1 is its only way out.\nNow the region of 2 at G4 can not grow to 2 cells.\nSuppose F3 is 3. Then:\nH1 is 3: The region of 3 at G1 needs more cells, and H1 is its only way out.\nI1 is 3: The region of 3 at G1 needs more cells, and I1 is its only way out.\nNow the region of 3 at H3 can not grow to 3 cells.\nSo F3 is 1.",
      set: [[23,1]] },
    // 15
    { hint: "The region of 3 at F2 needs more cells, and F1 is its only way out.",
      set: [[5,3]] },
    // 16
    { hint: "The region of 2 at E1 needs more cells, and D1 is its only way out.",
      set: [[3,2]] },
    // 17
    { hint: "D2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[12,3]] },
    // 18
    { hint: "Suppose H1 is 2. Then:\nI1 is 1: I1 can only hold 1.\nNow the region of 2 at H1 can not grow to 2 cells.\nSuppose H1 is 3. Then:\nNow the region of 3 at F1 has too many cells.\nSo H1 is 1.",
      set: [[7,1]] },
    // 19
    { hint: "I1 can only hold 2. With 1 it would join a region of the same size next to it and make it too big. For 3 there is not enough room around it.",
      set: [[8,2]] },
    // 20
    { hint: "H2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[16,3]] },
    // 21
    { hint: "G3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[24,2]] },
    // 22
    { hint: "F4 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[32,3]] },
    // 23
    { hint: "Suppose E3 is 1. Then:\nNow the region of 1 at E2 has too many cells.\nSuppose E3 is 3. Then:\nF5 is 3: The region of 3 at F4 needs more cells, and F5 is its only way out.\nNow the region of 3 at E3 can not grow to 3 cells.\nSo E3 is 2.",
      set: [[22,2]] },
    // 24
    { hint: "Suppose A1 is 2. Then:\nB3 is 2: The region of 2 at B2 needs more cells, and B3 is its only way out.\nNow the region of 2 at A1 can not grow to 2 cells.\nSuppose A1 is 3. Then:\nB1 is 3: The region of 3 at A1 needs more cells, and B1 is its only way out.\nC3 is 3: The region of 3 at C2 needs more cells, and C3 is its only way out.\nNow the region of 3 at A1 can not grow to 3 cells.\nSo A1 is 1.",
      set: [[0,1]] },
    // 25
    { hint: "Suppose B1 is 1. Then:\nNow the region of 1 at A1 has too many cells.\nSuppose B1 is 3. Then:\nC3 is 3: The region of 3 at C2 needs more cells, and C3 is its only way out.\nNow the region of 3 at B1 can not grow to 3 cells.\nSo B1 is 2.",
      set: [[1,2]] },
    // 26
    { hint: "A2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[9,3]] },
    // 27
    { hint: "B3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[19,1]] },
    // 28
    { hint: "B4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[28,2]] },
    // 29
    { hint: "Suppose C3 is 1. Then:\nNow the region of 1 at B3 has too many cells.\nSuppose C3 is 2. Then:\nC1 is 3: The region of 3 at C2 needs more cells, and C1 is its only way out.\nNow the region of 2 at C3 can not grow to 2 cells.\nSo C3 is 3.",
      set: [[20,3]] },
    // 30
    { hint: "C1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[2,1]] },
    // 31
    { hint: "Suppose F5 is 1. Then:\nNow the region of 1 at F5 has too many cells.\nSuppose F5 is 3. Then:\nD5 is 3: The region of 3 at D4 needs more cells, and D5 is its only way out.\nB5 is 2: B5 can only hold 2.\nNow the region of 3 at F4 can not grow to 3 cells.\nSo F5 is 2.",
      set: [[41,2]] },
    // 32
    { hint: "The region of 3 at F4 needs more cells, and E4 is its only way out.",
      set: [[31,3]] },
    // 33
    { hint: "The region of 2 at E3 needs more cells, and D3 is its only way out.",
      set: [[21,2]] },
    // 34
    { hint: "Suppose C6 is 1. Then:\nNow the region of 1 at B6 has too many cells.\nSuppose C6 is 2. Then:\nB5 is 3: The region of 3 at C5 needs more cells, and B5 is its only way out.\nNow the region of 3 at B5 can not grow to 3 cells.\nSo C6 is 3.",
      set: [[47,3]] },
    // 35
    { hint: "Suppose E6 is 1. Then:\nE5 is 2: E5 can only hold 2.\nNow no number fits in F6.\nSuppose E6 is 2. Then:\nD6 is 2: The region of 2 at E6 needs more cells, and D6 is its only way out.\nNow the region of 2 at F5 can not grow to 2 cells.\nSo E6 is 3.",
      set: [[49,3]] },
    // 36
    { hint: "Suppose C4 is 1. Then:\nB5 is 2: The region of 2 at B4 needs more cells, and B5 is its only way out.\nNow the region of 3 at C5 can not grow to 3 cells.\nSuppose C4 is 3. Then:\nNow the region of 3 at C2 has too many cells.\nSo C4 is 2.",
      set: [[29,2]] },
    // 37
    { hint: "B5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[37,3]] },
    // 38
    { hint: "Suppose D6 is 1. Then:\nD5 is 2: D5 can only hold 2.\nF6 is 2: The region of 2 at F5 needs more cells, and F6 is its only way out.\nNow the region of 2 at D5 can not grow to 2 cells.\nSuppose D6 is 3. Then:\nNow the region of 3 at B5 has too many cells.\nSo D6 is 2.",
      set: [[48,2]] },
    // 39
    { hint: "Suppose D5 is 1. Then:\nC8 is 2: The region of 2 at C7 needs more cells, and C8 is its only way out.\nNow the region of 2 at D6 can not grow to 2 cells.\nSuppose D5 is 3. Then:\nNow the region of 3 at D4 has too many cells.\nSo D5 is 2.",
      set: [[39,2]] },
    // 40
    { hint: "E5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[40,1]] },
    // 41
    { hint: "The region of 2 at F5 needs more cells, and F6 is its only way out.",
      set: [[50,2]] },
    // 42
    { hint: "Suppose H7 is 1. Then:\nC8 is 2: The region of 2 at C7 needs more cells, and C8 is its only way out.\nNow the region of 2 at G7 can not grow to 2 cells.\nSuppose H7 is 3. Then:\nNow the region of 3 at H5 has too many cells.\nSo H7 is 2.",
      set: [[61,2]] },
    // 43
    { hint: "Suppose C8 is 1. Then:\nB8 is 3: B8 can only hold 3.\nNow the region of 2 at C7 can not grow to 2 cells.\nSuppose C8 is 3. Then:\nA6 is 3: The region of 3 at A7 needs more cells, and A6 is its only way out.\nNow the region of 2 at C7 can not grow to 2 cells.\nSo C8 is 2.",
      set: [[65,2]] },
    // 44
    { hint: "Suppose E8 is 1. Then:\nD8 is 3: D8 can only hold 3.\nF7 is 3: The region of 3 at E6 needs more cells, and F7 is its only way out.\nNow no number fits in F8.\nSuppose E8 is 3. Then:\nB9 is 3: The region of 3 at C9 needs 3 cells. Without B9 it can not reach that many, so B9 belongs to it.\nNow no number fits in F8.\nSo E8 is 2.",
      set: [[67,2]] },
    // 45
    { hint: "Suppose F8 is 1. Then:\nNow the region of 1 at F8 has too many cells.\nSuppose F8 is 3. Then:\nD7 is 3: The region of 3 at E6 needs more cells, and D7 is its only way out.\nE9 is 2: The region of 2 at E8 needs more cells, and E9 is its only way out.\nNow the region of 3 at F8 can not grow to 3 cells.\nSo F8 is 2.",
      set: [[68,2]] },
    // 46
    { hint: "Suppose D9 is 1. Then:\nNow no number fits in E9.\nSuppose D9 is 2. Then:\nB9 is 3: The region of 3 at C9 needs more cells, and B9 is its only way out.\nNow the region of 2 at D9 can not grow to 2 cells.\nSo D9 is 3.",
      set: [[75,3]] },
    // 47
    { hint: "Suppose E9 is 1. Then:\nNow no number fits in F9.\nSuppose E9 is 2. Then:\nNow the region of 2 at E8 has too many cells.\nSo E9 is 3.",
      set: [[76,3]] },
    // 48
    { hint: "D8 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[66,1]] },
    // 49
    { hint: "D7 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[57,3]] },
    // 50
    { hint: "F7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[59,1]] },
    // 51
    { hint: "B9 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[73,1]] },
    // 52
    { hint: "B8 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[64,3]] },
    // 53
    { hint: "A6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[45,2]] },
    // 54
    { hint: "The region of 2 at A6 needs more cells, and A5 is its only way out.",
      set: [[36,2]] },
    // 55
    { hint: "F9 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[77,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
