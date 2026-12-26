// Marutaringu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwMDA1MDQwMDAwMDAwMDAwMDQwMDAwMDAwMDAzMDMwMDAwMDAwMTAzMDMwMTAxMDEwMTAzMDMwMTAxMDEwMTAyMDIiLCJuIjoiLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Every room needs at least one shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A1 is a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B1 is a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose C1 is a shaded cell.\nThen C2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So C1 is a white cell.",
      set: [[2,2]] },
    // 5
    { hint: "Suppose F1 is a white cell.\nThen E2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 6
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[11,1]] },
    // 7
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[10,2]] },
    // 8
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[3,1]] },
    // 9
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[9,1]] },
    // 10
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[17,1]] },
    // 11
    { hint: "Suppose A2 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So A2 is a white cell.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose B2 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So B2 is a white cell.",
      set: [[7,2]] },
    // 13
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So C2 is a white cell.",
      set: [[8,2]] },
    // 14
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[15,1]] },
    // 15
    { hint: "Suppose A3 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So A3 is a white cell.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So B3 is a white cell.",
      set: [[13,2]] },
    // 17
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So C3 is a white cell.",
      set: [[14,2]] },
    // 18
    { hint: "Suppose A4 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So A4 is a white cell.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose B4 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So B4 is a white cell.",
      set: [[19,2]] },
    // 20
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So C4 is a white cell.",
      set: [[20,2]] },
    // 21
    { hint: "Suppose E4 is a shaded cell.\nNow the shaded cells of the room at E3 are not in one straight line. So E4 is a white cell.",
      set: [[22,2]] },
    // 22
    { hint: "Suppose E5 is a shaded cell.\nNow the shaded cells of the room at E3 are not in one straight line. So E5 is a white cell.",
      set: [[28,2]] },
    // 23
    { hint: "Suppose A5 is a shaded cell.\nThen A6 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D4 are not in one straight line. So A5 is a white cell.",
      set: [[24,2]] },
    // 24
    { hint: "Suppose A6 is a shaded cell.\nNow A6 can not get two ring neighbours. So A6 is a white cell.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose B5 is a shaded cell.\nThen B6 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D4 are not in one straight line. So B5 is a white cell.",
      set: [[25,2]] },
    // 26
    { hint: "Suppose B6 is a shaded cell.\nNow B6 can not get two ring neighbours. So B6 is a white cell.",
      set: [[31,2]] },
    // 27
    { hint: "Suppose C5 is a shaded cell.\nThen C6 and D5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D4 are not in one straight line. So C5 is a white cell.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose C6 is a shaded cell.\nNow C6 can not get two ring neighbours. So C6 is a white cell.",
      set: [[32,2]] },
    // 29
    { hint: "Suppose E6 is a white cell.\nThen F6 is a shaded cell, since every room needs at least one shaded cell.\nNow F6 can not get two ring neighbours. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 30
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[33,1],[35,1]] },
    // 31
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[21,1]] },
    // 33
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[16,2]] },
    // 34
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 35
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
