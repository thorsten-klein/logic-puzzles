// Trinudo, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjMyMTIxMDIyMTAwMDAwMDAwMDAwMDAwMDMzMDAwMDAwMDAwMDAzMDAwMDAyMDAzMzAwMDIzMDEwMDAwMDEwMDAwMTAwMDMzMzAwMDAwMTAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The region of 3 at A1 needs more cells, and A2 is its only way out.",
      set: [[9,3]] },
    // 2
    { hint: "The region of 2 at B1 needs more cells, and B2 is its only way out.",
      set: [[10,2]] },
    // 3
    { hint: "The region of 3 at A1 needs more cells, and A3 is its only way out.",
      set: [[18,3]] },
    // 4
    { hint: "The region of 2 at D1 needs more cells, and D2 is its only way out.",
      set: [[12,2]] },
    // 5
    { hint: "F1 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[5,3]] },
    // 6
    { hint: "The region of 3 at F1 needs more cells, and F2 is its only way out.",
      set: [[14,3]] },
    // 7
    { hint: "C2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[11,3]] },
    // 8
    { hint: "The region of 3 at C2 needs more cells, and C3 is its only way out.",
      set: [[20,3]] },
    // 9
    { hint: "E2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[13,3]] },
    // 10
    { hint: "G2 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[15,1]] },
    // 11
    { hint: "H2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[16,3]] },
    // 12
    { hint: "I2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[17,2]] },
    // 13
    { hint: "The region of 2 at I2 needs more cells, and I3 is its only way out.",
      set: [[26,2]] },
    // 14
    { hint: "B3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[19,1]] },
    // 15
    { hint: "B4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[28,2]] },
    // 16
    { hint: "A6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[45,2]] },
    // 17
    { hint: "The region of 2 at A6 needs more cells, and A5 is its only way out.",
      set: [[36,2]] },
    // 18
    { hint: "A4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[27,1]] },
    // 19
    { hint: "The region of 2 at B4 needs more cells, and C4 is its only way out.",
      set: [[29,2]] },
    // 20
    { hint: "The region of 3 at C2 needs more cells, and D3 is its only way out.",
      set: [[21,3]] },
    // 21
    { hint: "D4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[30,1]] },
    // 22
    { hint: "C5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[38,1]] },
    // 23
    { hint: "B7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[55,2]] },
    // 24
    { hint: "C7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[56,2]] },
    // 25
    { hint: "H7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[61,2]] },
    // 26
    { hint: "The region of 3 at H6 needs more cells, and I6 is its only way out.",
      set: [[53,3]] },
    // 27
    { hint: "The region of 2 at H7 needs more cells, and I7 is its only way out.",
      set: [[62,2]] },
    // 28
    { hint: "The region of 3 at H6 needs more cells, and I5 is its only way out.",
      set: [[44,3]] },
    // 29
    { hint: "I4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[35,1]] },
    // 30
    { hint: "H4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[34,2]] },
    // 31
    { hint: "G4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[33,1]] },
    // 32
    { hint: "G5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[42,3]] },
    // 33
    { hint: "The region of 3 at G5 needs more cells, and F5 is its only way out.",
      set: [[41,3]] },
    // 34
    { hint: "The region of 2 at G6 needs more cells, and F6 is its only way out.",
      set: [[50,2]] },
    // 35
    { hint: "F7 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[59,3]] },
    // 36
    { hint: "B8 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[64,3]] },
    // 37
    { hint: "F8 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[68,2]] },
    // 38
    { hint: "The region of 3 at F7 needs more cells, and E7 is its only way out.",
      set: [[58,3]] },
    // 39
    { hint: "The region of 2 at F8 needs more cells, and E8 is its only way out.",
      set: [[67,2]] },
    // 40
    { hint: "D8 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[66,3]] },
    // 41
    { hint: "D7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[57,1]] },
    // 42
    { hint: "The region of 3 at E7 needs more cells, and E6 is its only way out.",
      set: [[49,3]] },
    // 43
    { hint: "The region of 3 at D8 needs more cells, and D9 is its only way out.",
      set: [[75,3]] },
    // 44
    { hint: "D6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[48,2]] },
    // 45
    { hint: "The region of 2 at D6 needs more cells, and D5 is its only way out.",
      set: [[39,2]] },
    // 46
    { hint: "E5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[40,1]] },
    // 47
    { hint: "The region of 3 at F5 needs more cells, and F4 is its only way out.",
      set: [[32,3]] },
    // 48
    { hint: "E4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[31,2]] },
    // 49
    { hint: "The region of 2 at E4 needs more cells, and E3 is its only way out.",
      set: [[22,2]] },
    // 50
    { hint: "F3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[23,1]] },
    // 51
    { hint: "E9 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[76,3]] },
    // 52
    { hint: "C9 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[74,2]] },
    // 53
    { hint: "The region of 2 at C9 needs more cells, and B9 is its only way out.",
      set: [[73,2]] },
    // 54
    { hint: "The region of 3 at B8 needs more cells, and A8 is its only way out.",
      set: [[63,3]] },
    // 55
    { hint: "The region of 3 at A8 needs more cells, and A9 is its only way out.",
      set: [[72,3]] },
    // 56
    { hint: "G9 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[78,2]] },
    // 57
    { hint: "The region of 2 at G9 needs more cells, and H9 is its only way out.",
      set: [[79,2]] },
    // 58
    { hint: "I9 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
