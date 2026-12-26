// Peintoeria, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMGIwOTA5MDkwNjBmMDAwYjBiMDgwNjA2MGYwMzBkMDgwODA1MDUwZjAzMDMwODBjMDUwMjBmMDMwNzA3MGMwNTAyMDIwMzA0MDQwZTBlMGUwYTAxMDEwMTAxMDEwZTBhIiwibiI6Ii4uLi4uLi4uMS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C2 are shaded cells, since all cells of a room have the same colour.\nNow a rule is broken at B2: This 1 already has its shaded neighbours. So B1 is a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[8,2],[9,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[2,1]] },
    // 4
    { hint: "All cells of a room have the same colour.",
      set: [[3,1],[4,1]] },
    // 5
    { hint: "Suppose A1 is a white cell.\nThen A2 is a shaded cell, since no 2×2 block may be all white.\nNow the room at A1 has two colours. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 6
    { hint: "All cells of a room have the same colour.",
      set: [[7,1]] },
    // 7
    { hint: "This 1 already has its shaded neighbours.",
      set: [[15,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[10,1],[17,1],[23,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[24,2]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[5,2],[12,2]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[31,2]] },
    // 14
    { hint: "Suppose A3 is a white cell.\nNow A1 and C1 can no longer connect. So A3 is a shaded cell.",
      set: [[14,1]] },
    // 15
    { hint: "All cells of a room have the same colour.",
      set: [[21,1],[22,1],[28,1],[35,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 17
    { hint: "All cells of a room have the same colour.",
      set: [[30,2]] },
    // 18
    { hint: "Suppose G1 is a white cell.\nThen G2 is a shaded cell, since no 2×2 block may be all white.\nNow the room at G1 has two colours. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 19
    { hint: "All cells of a room have the same colour.",
      set: [[13,1],[20,1],[27,1]] },
    // 20
    { hint: "Suppose E3 is a white cell.\nThen F3 is a shaded cell, since no 2×2 block may be all white.\nNow the room at E3 has two colours. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 21
    { hint: "All cells of a room have the same colour.",
      set: [[19,1],[25,1],[32,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 23
    { hint: "All cells of a room have the same colour.",
      set: [[33,2],[34,2]] },
    // 24
    { hint: "Suppose B6 is a white cell.\nThen C6 is a shaded cell, since no 2×2 block may be all white.\nNow the room at B6 has two colours. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 25
    { hint: "All cells of a room have the same colour.",
      set: [[37,1]] },
    // 26
    { hint: "Suppose A7 is a shaded cell.\nThen B7 is a white cell, since no 2×2 block may be all shaded.\nNow the room at A7 has two colours. So A7 is a white cell.",
      set: [[42,2]] },
    // 27
    { hint: "All cells of a room have the same colour.",
      set: [[43,2],[44,2],[45,2],[46,2]] },
    // 28
    { hint: "Suppose D6 is a white cell.\nThen E6 is a shaded cell, since no 2×2 block may be all white.\nNow the room at D6 has two colours. So D6 is a shaded cell.",
      set: [[38,1]] },
    // 29
    { hint: "All cells of a room have the same colour.",
      set: [[39,1],[40,1],[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
