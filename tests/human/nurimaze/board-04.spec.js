// Nurimaze, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimaze', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1hemUiLCJkIjp7InIiOjcsImMiOjcsImciOiIwZjA5MDkwMTAxMDEwNzAzMDAwMDA4MDgwNzA3MDMwMzBiMGIwODBhMDcwMzBlMGIwYzA4MGEwNzBlMGUwNDBjMDYwYTAyMDUwZDBkMGQwNjAyMDIwNTA1MDUwNTA2MDYwMiIsIm0iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDMwMTAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A room is shaded or white as a whole.",
      set: [[34,2],[41,2],[48,2]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[47,1]] },
    // 4
    { hint: "A room is shaded or white as a whole.",
      set: [[32,1],[39,1],[46,1]] },
    // 5
    { hint: "A room is shaded or white as a whole.",
      set: [[19,1],[26,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 7
    { hint: "A room is shaded or white as a whole.",
      set: [[10,2],[11,2],[18,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[17,1]] },
    // 9
    { hint: "A room is shaded or white as a whole.",
      set: [[16,1],[23,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 11
    { hint: "A room is shaded or white as a whole.",
      set: [[31,2]] },
    // 12
    { hint: "A room is shaded or white as a whole.",
      set: [[36,2],[37,2]] },
    // 13
    { hint: "No 2×2 block may be all white.",
      set: [[30,1]] },
    // 14
    { hint: "A room is shaded or white as a whole.",
      set: [[22,2],[29,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[21,1]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[35,1]] },
    // 17
    { hint: "A room is shaded or white as a whole.",
      set: [[7,1],[14,1],[15,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 19
    { hint: "A room is shaded or white as a whole.",
      set: [[9,2]] },
    // 20
    { hint: "A room is shaded or white as a whole.",
      set: [[42,1],[43,1],[44,1],[45,1]] },
    // 21
    { hint: "Suppose G2 is a shaded cell.\nNow B2 and G5 can no longer connect. So G2 is a white cell.",
      set: [[13,2]] },
    // 22
    { hint: "A room is shaded or white as a whole.",
      set: [[6,2],[12,2],[20,2],[27,2]] },
    // 23
    { hint: "No 2×2 block may be all white.",
      set: [[5,1]] },
    // 24
    { hint: "A room is shaded or white as a whole.",
      set: [[3,1],[4,1]] },
    // 25
    { hint: "Suppose B1 is a white cell.\nThen C1 is a shaded cell, since no 2×2 block may be all white.\nNow the room at B1 is partly shaded and partly white. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 26
    { hint: "A room is shaded or white as a whole.",
      set: [[2,1]] },
    // 27
    { hint: "Suppose A1 is a white cell.\nNow A1 and G1 can no longer connect. So A1 is a shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
