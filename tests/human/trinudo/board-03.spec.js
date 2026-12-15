// Trinudo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAzMDEwMTAwMDEwMDAwMDAwMDEwMDAwMDAwMzIwMDAwMDAwMDAwMDAzMDMzMDAifX0',
  steps: [
    // 1
    { hint: "F1 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[5,3]] },
    // 2
    { hint: "Suppose C6 is 1. Then:\nNow no number fits in C7.\nSuppose C6 is 3. Then:\nA7 is 3: The region of 3 at B7 needs more cells, and A7 is its only way out.\nNow the region of 3 at C6 can not grow to 3 cells.\nSo C6 is 2.",
      set: [[37,2]] },
    // 3
    { hint: "C7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[44,1]] },
    // 4
    { hint: "Suppose B4 is 1. Then:\nNow the region of 1 at A4 has too many cells.\nSuppose B4 is 3. Then:\nA7 is 3: The region of 3 at B7 needs more cells, and A7 is its only way out.\nA6 is 3: The region of 3 at A7 needs more cells, and A6 is its only way out.\nNow no number fits in A5.\nSo B4 is 2.",
      set: [[22,2]] },
    // 5
    { hint: "Suppose A2 is 1. Then:\nNow the region of 1 at A2 has too many cells.\nSuppose A2 is 2. Then:\nB3 is 2: The region of 2 at B4 needs more cells, and B3 is its only way out.\nNow no number fits in A3.\nSo A2 is 3.",
      set: [[7,3]] },
    // 6
    { hint: "Suppose A3 is 1. Then:\nNow the region of 1 at A3 has too many cells.\nSuppose A3 is 2. Then:\nA1 is 3: The region of 3 at A2 needs more cells, and A1 is its only way out.\nNow the region of 2 at A3 can not grow to 2 cells.\nSo A3 is 3.",
      set: [[14,3]] },
    // 7
    { hint: "Suppose A1 is 1. Then:\nB3 is 3: The region of 3 at A2 needs more cells, and B3 is its only way out.\nNow the region of 2 at B4 can not grow to 2 cells.\nSuppose A1 is 2. Then:\nB1 is 2: The region of 2 at A1 needs more cells, and B1 is its only way out.\nB3 is 3: The region of 3 at A2 needs more cells, and B3 is its only way out.\nNow the region of 2 at B4 can not grow to 2 cells.\nSo A1 is 3.",
      set: [[0,3]] },
    // 8
    { hint: "B1 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[1,2]] },
    // 9
    { hint: "The region of 2 at B1 needs more cells, and C1 is its only way out.",
      set: [[2,2]] },
    // 10
    { hint: "C2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[9,3]] },
    // 11
    { hint: "B3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose C3 is 1. Then:\nD2 is 3: The region of 3 at C2 needs more cells, and D2 is its only way out.\nD3 is 3: The region of 3 at C2 needs more cells, and D3 is its only way out.\nNow the region of 3 at E1 can not grow to 3 cells.\nSuppose C3 is 2. Then:\nNow the region of 2 at B3 has too many cells.\nSo C3 is 3.",
      set: [[16,3]] },
    // 13
    { hint: "Suppose A5 is 1. Then:\nNow the region of 1 at A4 has too many cells.\nSuppose A5 is 3. Then:\nA6 is 3: The region of 3 at A5 needs more cells, and A6 is its only way out.\nB6 is 1: B6 can only hold 1.\nNow the region of 3 at B7 can not grow to 3 cells.\nSo A5 is 2.",
      set: [[28,2]] },
    // 14
    { hint: "The region of 2 at A5 needs more cells, and A6 is its only way out.",
      set: [[35,2]] },
    // 15
    { hint: "The region of 3 at B5 needs more cells, and B6 is its only way out.",
      set: [[36,3]] },
    // 16
    { hint: "A7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[42,1]] },
    // 17
    { hint: "Suppose D2 is 1. Then:\nD1 is 3: D1 can only hold 3.\nE2 is 2: E2 can only hold 2.\nE3 is 2: The region of 2 at E2 needs more cells, and E3 is its only way out.\nD3 is 3: D3 can only hold 3.\nF3 is 3: F3 can only hold 3.\nC4 is 1: C4 can only hold 1.\nNow no number fits in D4.\nSuppose D2 is 3. Then:\nD1 is 1: D1 can only hold 1.\nNow the region of 3 at E1 can not grow to 3 cells.\nSo D2 is 2.",
      set: [[10,2]] },
    // 18
    { hint: "Suppose D1 is 1. Then:\nE2 is 3: The region of 3 at E1 needs more cells, and E2 is its only way out.\nD3 is 2: The region of 2 at D2 needs more cells, and D3 is its only way out.\nC4 is 3: The region of 3 at C2 needs more cells, and C4 is its only way out.\nE3 is 1: E3 can only hold 1.\nD4 is 1: D4 can only hold 1.\nD5 is 3: D5 can only hold 3.\nE5 is 3: The region of 3 at D5 needs more cells, and E5 is its only way out.\nF7 is 3: The region of 3 at D7 needs more cells, and F7 is its only way out.\n(11 more steps)\nNow no number fits in F3.\nSuppose D1 is 2. Then:\nNow the region of 2 at B1 has too many cells.\nSo D1 is 3.",
      set: [[3,3]] },
    // 19
    { hint: "E2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[11,2]] },
    // 20
    { hint: "Suppose D4 is 1. Then:\nD3 is 3: D3 can only hold 3.\nNow no number fits in C4.\nSuppose D4 is 3. Then:\nD3 is 1: D3 can only hold 1.\nNow the region of 3 at C2 can not grow to 3 cells.\nSo D4 is 2.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose F3 is 1. Then:\nNow the region of 1 at F2 has too many cells.\nSuppose F3 is 2. Then:\nE4 is 2: The region of 2 at D4 needs more cells, and E4 is its only way out.\nG3 is 2: The region of 2 at F3 needs more cells, and G3 is its only way out.\nNow no number fits in G2.\nSo F3 is 3.",
      set: [[19,3]] },
    // 22
    { hint: "Suppose D5 is 2. Then:\nNow the region of 2 at D4 has too many cells.\nSuppose D5 is 3. Then:\nE4 is 2: The region of 2 at D4 needs more cells, and E4 is its only way out.\nE5 is 3: The region of 3 at D5 needs more cells, and E5 is its only way out.\nF5 is 3: The region of 3 at D5 needs more cells, and F5 is its only way out.\nF7 is 3: The region of 3 at D7 needs more cells, and F7 is its only way out.\nF4 is 1: F4 can only hold 1.\nD6 is 1: D6 can only hold 1.\nE6 is 2: E6 can only hold 2.\nF6 is 2: The region of 2 at E6 needs more cells, and F6 is its only way out.\n(2 more steps)\nNow no number fits in G7.\nSo D5 is 1.",
      set: [[31,1]] },
    // 23
    { hint: "D6 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[38,3]] },
    // 24
    { hint: "Suppose F5 is 1. Then:\nE4 is 2: The region of 2 at D4 needs more cells, and E4 is its only way out.\nNow no number fits in E5.\nSuppose F5 is 2. Then:\nE4 is 2: The region of 2 at D4 needs more cells, and E4 is its only way out.\nNow no number fits in E5.\nSo F5 is 3.",
      set: [[33,3]] },
    // 25
    { hint: "Suppose E5 is 1. Then:\nNow the region of 1 at D5 has too many cells.\nSuppose E5 is 2. Then:\nE6 is 2: The region of 2 at E5 needs more cells, and E6 is its only way out.\nNow the region of 2 at D4 can not grow to 2 cells.\nSo E5 is 3.",
      set: [[32,3]] },
    // 26
    { hint: "Suppose F4 is 2. Then:\nG4 is 2: The region of 2 at F4 needs more cells, and G4 is its only way out.\nNow the region of 2 at D4 can not grow to 2 cells.\nSuppose F4 is 3. Then:\nNow the region of 3 at F3 has too many cells.\nSo F4 is 1.",
      set: [[26,1]] },
    // 27
    { hint: "Suppose E4 is 1. Then:\nNow the region of 1 at E4 has too many cells.\nSuppose E4 is 3. Then:\nG3 is 3: The region of 3 at F3 needs more cells, and G3 is its only way out.\nNow the region of 2 at D4 can not grow to 2 cells.\nSo E4 is 2.",
      set: [[25,2]] },
    // 28
    { hint: "Suppose G4 is 1. Then:\nNow the region of 1 at F4 has too many cells.\nSuppose G4 is 3. Then:\nG3 is 3: The region of 3 at G4 needs more cells, and G3 is its only way out.\nNow no number fits in G2.\nSo G4 is 2.",
      set: [[27,2]] },
    // 29
    { hint: "Suppose G2 is 1. Then:\nNow the region of 1 at G1 has too many cells.\nSuppose G2 is 2. Then:\nG5 is 2: The region of 2 at G4 needs more cells, and G5 is its only way out.\nNow the region of 2 at G2 can not grow to 2 cells.\nSo G2 is 3.",
      set: [[13,3]] },
    // 30
    { hint: "The region of 3 at G2 needs more cells, and G3 is its only way out.",
      set: [[20,3]] },
    // 31
    { hint: "The region of 2 at G4 needs more cells, and G5 is its only way out.",
      set: [[34,2]] },
    // 32
    { hint: "E3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[18,1]] },
    // 33
    { hint: "D3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[17,3]] },
    // 34
    { hint: "C4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[23,1]] },
    // 35
    { hint: "Suppose E6 is 2. Then:\nF6 is 3: The region of 3 at E5 needs more cells, and F6 is its only way out.\nNow the region of 2 at E6 can not grow to 2 cells.\nSuppose E6 is 3. Then:\nNow the region of 3 at E5 has too many cells.\nSo E6 is 1.",
      set: [[39,1]] },
    // 36
    { hint: "The region of 3 at E5 needs more cells, and F6 is its only way out.",
      set: [[40,3]] },
    // 37
    { hint: "G6 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[41,1]] },
    // 38
    { hint: "Suppose F7 is 1. Then:\nNow no number fits in G7.\nSuppose F7 is 3. Then:\nNow the region of 3 at E5 has too many cells.\nSo F7 is 2.",
      set: [[47,2]] },
    // 39
    { hint: "The region of 2 at F7 needs more cells, and G7 is its only way out.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
