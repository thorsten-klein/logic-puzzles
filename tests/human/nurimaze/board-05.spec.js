// Nurimaze, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimaze', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1hemUiLCJkIjp7InIiOjcsImMiOjcsImciOiIwNjA2MDYwYzBiMGQwZDAwMGUwZTBjMDEwMTBkMDAwMDBlMGMwMTA5MDkwNTA1MDgwODA4MDgwOTA1MGYwMjA3MDcwODAzMDUwZjAyMGEwNDA0MDMwNTBmMGEwYTBhMGEwYSIsIm0iOiIwMDAwNDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A room is shaded or white as a whole.",
      set: [[12,2],[18,2]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[5,1]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 4
    { hint: "A room is shaded or white as a whole.",
      set: [[21,2],[22,2],[28,2],[35,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[29,1]] },
    // 6
    { hint: "A room is shaded or white as a whole.",
      set: [[20,1],[27,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 8
    { hint: "A room is shaded or white as a whole.",
      set: [[23,2],[24,2],[25,2],[33,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[17,1]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[32,1]] },
    // 11
    { hint: "A room is shaded or white as a whole.",
      set: [[31,1]] },
    // 12
    { hint: "A room is shaded or white as a whole.",
      set: [[3,1],[10,1]] },
    // 13
    { hint: "A room is shaded or white as a whole.",
      set: [[6,1],[13,1]] },
    // 14
    { hint: "A room is shaded or white as a whole.",
      set: [[36,1],[43,1]] },
    // 15
    { hint: "Suppose A2 is a white cell.\nThen A3 and B3 are white cells, since a room is shaded or white as a whole.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all white. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 16
    { hint: "A room is shaded or white as a whole.",
      set: [[14,1],[15,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 18
    { hint: "A room is shaded or white as a whole.",
      set: [[9,2],[16,2]] },
    // 19
    { hint: "Suppose A1 is a white cell.\nThen B1 and C1 are white cells, since a room is shaded or white as a whole.\nNow a rule is broken at B1, C1, B2 and C2: No 2×2 block may be all white. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 20
    { hint: "A room is shaded or white as a whole.",
      set: [[1,1],[2,1]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nThen C6 is a white cell, since no 2×2 block may be all shaded.\nNow the room at C5 is partly shaded and partly white. So C5 is a white cell.",
      set: [[30,2]] },
    // 22
    { hint: "A room is shaded or white as a whole.",
      set: [[37,2]] },
    // 23
    { hint: "Suppose D6 is a white cell.\nThen C7, D7, E7, F7 and G7 are white cells, since a room is shaded or white as a whole.\nNow a rule is broken at C6, D6, C7 and D7: No 2×2 block may be all white. So D6 is a shaded cell.",
      set: [[38,1]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[39,2]] },
    // 25
    { hint: "A room is shaded or white as a whole.",
      set: [[40,2]] },
    // 26
    { hint: "A room is shaded or white as a whole.",
      set: [[44,1],[45,1],[46,1],[47,1],[48,1]] },
    // 27
    { hint: "Suppose G5 is a white cell.\nThen G6 is a shaded cell, since no 2×2 block may be all white.\nNow the room at G5 is partly shaded and partly white. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 28
    { hint: "A room is shaded or white as a whole.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
