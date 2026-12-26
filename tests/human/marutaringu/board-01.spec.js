// Marutaringu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMzAzMDMwMjAyMDMwMDAzMDMwMjAwMDAwMzAzMDIwMDAwMDEwMjAyMDAwMTAxMDEwMiIsIm4iOiIyLC0xLDMsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A1 is a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose E1 is a shaded cell.\nThen E2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D1 are not in one straight line. So E1 is a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So D1 is a white cell.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose C1 is a shaded cell.\nThen C2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So C1 is a white cell.",
      set: [[2,2]] },
    // 5
    { hint: "Suppose B1 is a shaded cell.\nNow B1 can not get two ring neighbours. So B1 is a white cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So A2 is a white cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at B2: This room already has its 2 shaded cells. So A3 is a white cell.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at B2: This room already has its 2 shaded cells. So A4 is a white cell.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose A5 is a shaded cell.\nNow A5 can not get two ring neighbours. So A5 is a white cell.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose B3 is a white cell.\nThen B2 and B4 are shaded cells, since the room at B2 needs 2 shaded cells.\nNow B2 can not get two ring neighbours. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 11
    { hint: "Suppose C3 is a white cell.\nThen B2 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at B2: This room already has its 2 shaded cells. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So D2 is a white cell.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose E2 is a shaded cell.\nNow E2 can not get two ring neighbours. So E2 is a white cell.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose B2 is a shaded cell.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow B2 can not get two ring neighbours. So B2 is a white cell.",
      set: [[6,2]] },
    // 15
    { hint: "This room needs 2 shaded cells.",
      set: [[16,1]] },
    // 16
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[17,2]] },
    // 17
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[21,1]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[22,1]] },
    // 19
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 20
    { hint: "Suppose C2 is a shaded cell.\nNow C2 can not get two ring neighbours. So C2 is a white cell.",
      set: [[7,2]] },
    // 21
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[13,1]] },
    // 22
    { hint: "Suppose E3 is a white cell.\nThen D4, E4 and E5 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow a rule is broken at D4, E4, D5 and E5: The ring is one cell thick: no 2×2 block is all shaded. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 23
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[18,2]] },
    // 24
    { hint: "This room needs 3 shaded cells.",
      set: [[19,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
