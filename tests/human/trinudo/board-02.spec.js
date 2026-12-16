// Trinudo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAwMDAzMzAwMDAwMDAxMzEwMDAwMDEifX0',
  steps: [
    // 1
    { hint: "Suppose E3 is 1. Then:\nNow no number fits in E4.\nSuppose E3 is 3. Then:\nNow no number fits in E4.\nSo E3 is 2.",
      set: [[14,2]] },
    // 2
    { hint: "E4 can only hold 2. With 1 it would join a region of the same size next to it and make it too big. For 3 there is not enough room around it.",
      set: [[19,2]] },
    // 3
    { hint: "D3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[13,3]] },
    // 4
    { hint: "E2 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose D1 is 1. Then:\nNow no number fits in E1.\nSuppose D1 is 3. Then:\nNow the region of 3 at D1 has too many cells.\nSo D1 is 2.",
      set: [[3,2]] },
    // 6
    { hint: "E1 can only hold 2. With 1 it would join a region of the same size next to it and make it too big. For 3 there is not enough room around it.",
      set: [[4,2]] },
    // 7
    { hint: "C1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose B5 is 1. Then:\nNow the region of 1 at B4 has too many cells.\nSuppose B5 is 3. Then:\nC5 is 3: The region of 3 at C4 needs more cells, and C5 is its only way out.\nNow no number fits in D5.\nSo B5 is 2.",
      set: [[21,2]] },
    // 9
    { hint: "Suppose A4 is 1. Then:\nNow the region of 1 at A4 has too many cells.\nSuppose A4 is 2. Then:\nA3 is 2: The region of 2 at A4 needs more cells, and A3 is its only way out.\nNow no number fits in B3.\nSo A4 is 3.",
      set: [[15,3]] },
    // 10
    { hint: "The region of 3 at A4 needs 3 cells. Without A3 it can not reach that many, so A3 belongs to it.",
      set: [[10,3]] },
    // 11
    { hint: "Suppose C5 is 1. Then:\nNow no number fits in D5.\nSuppose C5 is 2. Then:\nNow no number fits in D5.\nSo C5 is 3.",
      set: [[22,3]] },
    // 12
    { hint: "The region of 2 at B5 needs more cells, and A5 is its only way out.",
      set: [[20,2]] },
    // 13
    { hint: "D5 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[23,3]] },
    // 14
    { hint: "Suppose B1 is 1. Then:\nNow the region of 1 at B1 has too many cells.\nSuppose B1 is 3. Then:\nA1 is 3: The region of 3 at B1 needs more cells, and A1 is its only way out.\nB3 is 3: The region of 3 at A3 needs more cells, and B3 is its only way out.\nNow the region of 3 at A1 can not grow to 3 cells.\nSo B1 is 2.",
      set: [[1,2]] },
    // 15
    { hint: "Suppose B2 is 2. Then:\nB3 is 3: B3 can only hold 3.\nA1 is 1: A1 can only hold 1. For 3 there is not enough room around it.\nNow no number fits in A2.\nSuppose B2 is 3. Then:\nNow the region of 3 at B2 has too many cells.\nSo B2 is 1.",
      set: [[6,1]] },
    // 16
    { hint: "The region of 2 at B1 needs more cells, and A1 is its only way out.",
      set: [[0,2]] },
    // 17
    { hint: "A2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[5,3]] },
    // 18
    { hint: "B3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[11,2]] },
    // 19
    { hint: "The region of 2 at B3 needs more cells, and C3 is its only way out.",
      set: [[12,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
