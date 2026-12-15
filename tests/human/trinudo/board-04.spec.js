// Trinudo, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjEwMTMwMDMxMDMwMDAwMDAyMDEwMDAwMDAwMjAwMDAyMzAwMDAyMDAxMDAwMDIwMzAwMDAwMDAwMDMyMDAwMDAifX0',
  steps: [
    // 1
    { hint: "B1 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[1,3]] },
    // 2
    { hint: "Suppose E1 is 1. Then:\nD2 is 3: The region of 3 at D1 needs more cells, and D2 is its only way out.\nNow no number fits in C2.\nSuppose E1 is 2. Then:\nD2 is 3: The region of 3 at D1 needs more cells, and D2 is its only way out.\nNow no number fits in C2.\nSo E1 is 3.",
      set: [[4,3]] },
    // 3
    { hint: "Suppose F2 is 1. Then:\nNow no number fits in F1.\nSuppose F2 is 3. Then:\nD2 is 3: The region of 3 at D1 needs more cells, and D2 is its only way out.\nNow no number fits in C2.\nSo F2 is 2.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose H2 is 1. Then:\nNow the region of 1 at H1 has too many cells.\nSuppose H2 is 2. Then:\nG2 is 3: The region of 3 at G1 needs more cells, and G2 is its only way out.\nNow the region of 2 at H2 can not grow to 2 cells.\nSo H2 is 3.",
      set: [[15,3]] },
    // 5
    { hint: "Suppose E2 is 1. Then:\nD2 is 3: The region of 3 at D1 needs more cells, and D2 is its only way out.\nNow no number fits in C2.\nSuppose E2 is 2. Then:\nD2 is 3: The region of 3 at D1 needs more cells, and D2 is its only way out.\nNow no number fits in C2.\nSo E2 is 3.",
      set: [[12,3]] },
    // 6
    { hint: "Suppose C2 is 1. Then:\nNow the region of 1 at C1 has too many cells.\nSuppose C2 is 3. Then:\nG2 is 3: The region of 3 at G1 needs more cells, and G2 is its only way out.\nA2 is 2: A2 can only hold 2.\nNow no number fits in B3.\nSo C2 is 2.",
      set: [[10,2]] },
    // 7
    { hint: "The region of 2 at C2 needs more cells, and D2 is its only way out.",
      set: [[11,2]] },
    // 8
    { hint: "D3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[19,3]] },
    // 9
    { hint: "Suppose G2 is 1. Then:\nH3 is 3: The region of 3 at H2 needs more cells, and H3 is its only way out.\nNow the region of 3 at G1 can not grow to 3 cells.\nSuppose G2 is 2. Then:\nH3 is 3: The region of 3 at H2 needs more cells, and H3 is its only way out.\nNow the region of 3 at G1 can not grow to 3 cells.\nSo G2 is 3.",
      set: [[14,3]] },
    // 10
    { hint: "Suppose G3 is 2. Then:\nF1 is 2: The region of 2 at F2 needs more cells, and F1 is its only way out.\nNow the region of 2 at G3 can not grow to 2 cells.\nSuppose G3 is 3. Then:\nNow the region of 3 at G1 has too many cells.\nSo G3 is 1.",
      set: [[22,1]] },
    // 11
    { hint: "H3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[23,2]] },
    // 12
    { hint: "G4 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[30,3]] },
    // 13
    { hint: "Suppose E5 is 2. Then:\nNow the region of 2 at E5 has too many cells.\nSuppose E5 is 3. Then:\nD4 is 3: The region of 3 at D3 needs more cells, and D4 is its only way out.\nE6 is 3: The region of 3 at E5 needs more cells, and E6 is its only way out.\nNow the region of 3 at D3 can not grow to 3 cells.\nSo E5 is 1.",
      set: [[36,1]] },
    // 14
    { hint: "E6 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[44,3]] },
    // 15
    { hint: "Suppose E4 is 1. Then:\nNow the region of 1 at E4 has too many cells.\nSuppose E4 is 3. Then:\nD4 is 3: The region of 3 at D3 needs more cells, and D4 is its only way out.\nG5 is 3: The region of 3 at G4 needs more cells, and G5 is its only way out.\nH7 is 3: The region of 3 at H6 needs more cells, and H7 is its only way out.\nNow the region of 3 at G4 can not grow to 3 cells.\nSo E4 is 2.",
      set: [[28,2]] },
    // 16
    { hint: "Suppose E3 is 1. Then:\nD4 is 3: The region of 3 at D3 needs more cells, and D4 is its only way out.\nNow the region of 2 at E4 can not grow to 2 cells.\nSuppose E3 is 3. Then:\nNow the region of 3 at D1 has too many cells.\nSo E3 is 2.",
      set: [[20,2]] },
    // 17
    { hint: "The region of 3 at D3 needs more cells, and D4 is its only way out.",
      set: [[27,3]] },
    // 18
    { hint: "The region of 3 at D3 needs more cells, and D5 is its only way out.",
      set: [[35,3]] },
    // 19
    { hint: "F3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[21,3]] },
    // 20
    { hint: "The region of 2 at F2 needs more cells, and F1 is its only way out.",
      set: [[5,2]] },
    // 21
    { hint: "The region of 3 at F3 needs more cells, and F4 is its only way out.",
      set: [[29,3]] },
    // 22
    { hint: "G5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[38,1]] },
    // 23
    { hint: "H5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[39,3]] },
    // 24
    { hint: "G6 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[46,3]] },
    // 25
    { hint: "Suppose H7 is 1. Then:\nE7 is 3: The region of 3 at E6 needs more cells, and E7 is its only way out.\nG7 is 2: G7 can only hold 2.\nG8 is 2: The region of 2 at G7 needs more cells, and G8 is its only way out.\nNow no number fits in H8.\nSuppose H7 is 3. Then:\nNow the region of 3 at H5 has too many cells.\nSo H7 is 2.",
      set: [[55,2]] },
    // 26
    { hint: "Suppose G7 is 1. Then:\nE7 is 3: The region of 3 at E6 needs more cells, and E7 is its only way out.\nH8 is 2: The region of 2 at H7 needs more cells, and H8 is its only way out.\nF7 is 3: F7 can only hold 3.\nNow no number fits in G8.\nSuppose G7 is 3. Then:\nNow the region of 3 at H5 has too many cells.\nSo G7 is 2.",
      set: [[54,2]] },
    // 27
    { hint: "Suppose G8 is 1. Then:\nNow no number fits in H8.\nSuppose G8 is 2. Then:\nNow the region of 2 at G7 has too many cells.\nSo G8 is 3.",
      set: [[62,3]] },
    // 28
    { hint: "The region of 3 at G8 needs 3 cells. Without F8 it can not reach that many, so F8 belongs to it.",
      set: [[61,3]] },
    // 29
    { hint: "Suppose F7 is 2. Then:\nNow the region of 2 at F5 has too many cells.\nSuppose F7 is 3. Then:\nH8 is 1: H8 can only hold 1.\nNow the region of 3 at E6 can not grow to 3 cells.\nSo F7 is 1.",
      set: [[53,1]] },
    // 30
    { hint: "Suppose E8 is 2. Then:\nE7 is 3: The region of 3 at E6 needs more cells, and E7 is its only way out.\nNow the region of 2 at E8 can not grow to 2 cells.\nSuppose E8 is 3. Then:\nE7 is 2: E7 can only hold 2.\nNow the region of 3 at E6 can not grow to 3 cells.\nSo E8 is 1.",
      set: [[60,1]] },
    // 31
    { hint: "The region of 3 at F8 needs more cells, and H8 is its only way out.",
      set: [[63,3]] },
    // 32
    { hint: "Suppose D7 is 1. Then:\nNow no number fits in E7.\nSuppose D7 is 2. Then:\nNow no number fits in D8.\nSo D7 is 3.",
      set: [[51,3]] },
    // 33
    { hint: "E7 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[52,3]] },
    // 34
    { hint: "D8 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[59,2]] },
    // 35
    { hint: "C7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[50,1]] },
    // 36
    { hint: "Suppose C6 is 1. Then:\nNow the region of 1 at C6 has too many cells.\nSuppose C6 is 3. Then:\nB6 is 3: The region of 3 at C6 needs more cells, and B6 is its only way out.\nA4 is 3: The region of 3 at A5 needs more cells, and A4 is its only way out.\nNow the region of 3 at B6 can not grow to 3 cells.\nSo C6 is 2.",
      set: [[42,2]] },
    // 37
    { hint: "C5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[34,1]] },
    // 38
    { hint: "The region of 2 at C4 needs more cells, and B4 is its only way out.",
      set: [[25,2]] },
    // 39
    { hint: "The region of 3 at A5 needs 3 cells. Without B5 it can not reach that many, so B5 belongs to it.",
      set: [[33,3]] },
    // 40
    { hint: "B3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[17,3]] },
    // 41
    { hint: "A2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[8,2]] },
    // 42
    { hint: "Suppose B7 is 1. Then:\nNow the region of 1 at B7 has too many cells.\nSuppose B7 is 2. Then:\nD6 is 2: The region of 2 at C6 needs more cells, and D6 is its only way out.\nA7 is 2: The region of 2 at B7 needs more cells, and A7 is its only way out.\nNow the region of 3 at B8 can not grow to 3 cells.\nSo B7 is 3.",
      set: [[49,3]] },
    // 43
    { hint: "B6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[41,2]] },
    // 44
    { hint: "The region of 3 at A5 needs more cells, and A4 is its only way out.",
      set: [[24,3]] },
    // 45
    { hint: "D6 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[43,1]] },
    // 46
    { hint: "Suppose A7 is 1. Then:\nNow the region of 1 at A6 has too many cells.\nSuppose A7 is 2. Then:\nA8 is 2: The region of 2 at A7 needs more cells, and A8 is its only way out.\nNow the region of 3 at B7 can not grow to 3 cells.\nSo A7 is 3.",
      set: [[48,3]] },
    // 47
    { hint: "A8 can only hold 1. With 3 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
