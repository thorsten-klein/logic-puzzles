// Peintoeria, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMDEwYjBiMDIwMjAxMDYwNjA2MDgwMjAxMDYwNTA4MDgwYTAxMDYwNTA0MDgwYTAxMDkwOTA5MDAwMzAxMDkwNzA3MDcwNyIsIm4iOiIuLi4uLi4uLi4uMy4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a white cell.\nThen E3, D2 and F2 are shaded cells, since this 3 needs more shaded neighbours.\nNow the room at E1 has two colours. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[5,1],[11,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 4
    { hint: "All cells of a room have the same colour.",
      set: [[15,2],[16,2],[22,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[9,1]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[21,1]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[7,1],[8,1],[13,1],[19,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose D5 is a white cell.\nNow E1 and D4 can no longer connect. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 11
    { hint: "All cells of a room have the same colour.",
      set: [[25,1],[26,1],[31,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[33,2],[34,2],[35,2]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nThen B1, A2, A3, A4, A5 and A6 are shaded cells, since all cells of a room have the same colour.\nNow a rule is broken at A1, B1, A2 and B2: No 2×2 block may be all shaded. So A1 is a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "All cells of a room have the same colour.",
      set: [[1,2],[6,2],[12,2],[18,2],[24,2],[30,2]] },
    // 16
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow the room at C1 has two colours. So C1 is a white cell.",
      set: [[2,2]] },
    // 17
    { hint: "All cells of a room have the same colour.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose F3 is a white cell.\nNow E1 and B2 can no longer connect. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 19
    { hint: "All cells of a room have the same colour.",
      set: [[23,1]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow E1 and B2 can no longer connect. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose F5 is a white cell.\nNow E1 and B2 can no longer connect. So F5 is a shaded cell.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
