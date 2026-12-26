// Marutaringu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMjAyMDIwNzA3MDcwNzAyMDIwMjA3MDAwNzA3MDIwMjAyMDEwMDA4MDcwMjAyMDIwMTAwMDgwNzAyMDIwMTAxMDAwNzA3MDMwNDA0MDUwNTA3MDYwMzA0MDQwNTA1MDUwNiIsIm4iOiIyLC0xLC0xLC0xLC0xLC0xLC0xLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A1 is a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B1 is a white cell.",
      set: [[1,2]] },
    // 3
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D1 are not in one straight line. So G1 is a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose F1 is a shaded cell.\nThen F2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D1 are not in one straight line. So F1 is a white cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A2 is a white cell.",
      set: [[7,2]] },
    // 6
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B2 is a white cell.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose G2 is a shaded cell.\nThen G3 and F2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D1 are not in one straight line. So G2 is a white cell.",
      set: [[13,2]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A3 is a white cell.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose B3 is a shaded cell.\nThen B4 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B3 is a white cell.",
      set: [[15,2]] },
    // 10
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A4 is a white cell.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose B4 is a shaded cell.\nThen B5 and C4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B4 is a white cell.",
      set: [[22,2]] },
    // 12
    { hint: "Suppose A6 is a white cell.\nThen A7 is a shaded cell, since every room needs at least one shaded cell.\nNow A7 can not get two ring neighbours. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 13
    { hint: "Suppose G6 is a white cell.\nThen G7 is a shaded cell, since every room needs at least one shaded cell.\nNow G7 can not get two ring neighbours. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 14
    { hint: "Suppose G7 is a white cell.\nThen G5 and F6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at D1 are not in one straight line. So G7 is a shaded cell.",
      set: [[48,1]] },
    // 15
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[47,1]] },
    // 16
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[40,2]] },
    // 17
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[34,1]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[46,1]] },
    // 19
    { hint: "Suppose D1 is a shaded cell.\nNow the shaded cells of the room at D1 are not in one straight line. So D1 is a white cell.",
      set: [[3,2]] },
    // 20
    { hint: "Suppose C1 is a shaded cell.\nNow C1 can not get two ring neighbours. So C1 is a white cell.",
      set: [[2,2]] },
    // 21
    { hint: "Suppose E1 is a shaded cell.\nNow E1 can not get two ring neighbours. So E1 is a white cell.",
      set: [[4,2]] },
    // 22
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded cells of the room at D1 are not in one straight line. So D2 is a white cell.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose C2 is a shaded cell.\nNow C2 can not get two ring neighbours. So C2 is a white cell.",
      set: [[9,2]] },
    // 24
    { hint: "Suppose F2 is a shaded cell.\nNow the shaded cells of the room at D1 are not in one straight line. So F2 is a white cell.",
      set: [[12,2]] },
    // 25
    { hint: "Suppose E2 is a shaded cell.\nNow E2 can not get two ring neighbours. So E2 is a white cell.",
      set: [[11,2]] },
    // 26
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded cells of the room at D6 are not in one straight line. So D6 is a white cell.",
      set: [[38,2]] },
    // 27
    { hint: "Suppose E6 is a shaded cell.\nNow the shaded cells of the room at D6 are not in one straight line. So E6 is a white cell.",
      set: [[39,2]] },
    // 28
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[45,1]] },
    // 29
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[44,1]] },
    // 30
    { hint: "Suppose B6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So B6 is a white cell.",
      set: [[36,2]] },
    // 31
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[28,1],[42,1]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[29,1]] },
    // 33
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[30,1]] },
    // 34
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[43,1]] },
    // 35
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[37,2]] },
    // 36
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So C3 is a white cell.",
      set: [[16,2]] },
    // 37
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded cells of the room at D3 are not in one straight line. So D3 is a white cell.",
      set: [[17,2]] },
    // 38
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded cells of the room at A1 are not in one straight line. So C4 is a white cell.",
      set: [[23,2]] },
    // 39
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[31,1]] },
    // 40
    { hint: "Suppose D4 is a shaded cell.\nNow the shaded cells of the room at D3 are not in one straight line. So D4 is a white cell.",
      set: [[24,2]] },
    // 41
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1]] },
    // 42
    { hint: "Suppose E3 is a shaded cell.\nThen E4 is a white cell, since the room at E2 already has its 2 shaded cells.\nNow E3 can not get two ring neighbours. So E3 is a white cell.",
      set: [[18,2]] },
    // 43
    { hint: "This room needs 2 shaded cells.",
      set: [[25,1]] },
    // 44
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[26,1]] },
    // 45
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[33,2]] },
    // 46
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
