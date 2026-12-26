// Aqre, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDQwMTAxMDYwNjAwMDUwNTA1MDUwNjAwMDUwNTA1MDUwMjAwMDMwMzAyMDIwMjAzMDMwMzAyMDIwMjAzMDMwMzAyMDIwMiIsIm4iOiIyLDAsMSw1LC0xLC0xLDIifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[2,2],[3,2]] },
    // 2
    { hint: "Suppose D4 is a shaded cell.\nThen F3, E4, F4, D5, E5, F5, D6, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow a rule is broken at F3, F4, F5 and F6: Four white cells in a column are not allowed. So D4 is a white cell.",
      set: [[21,2]] },
    // 3
    { hint: "Suppose E4 is a shaded cell.\nThen F3, F4, D5, E5, F5, D6, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow a rule is broken at F3, F4, F5 and F6: Four white cells in a column are not allowed. So E4 is a white cell.",
      set: [[22,2]] },
    // 4
    { hint: "Suppose D5 is a shaded cell.\nThen F3, F4, E5, F5, D6, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow a rule is broken at F3, F4, F5 and F6: Four white cells in a column are not allowed. So D5 is a white cell.",
      set: [[27,2]] },
    // 5
    { hint: "Suppose E5 is a shaded cell.\nThen F3, F4, F5, D6, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow a rule is broken at F3, F4, F5 and F6: Four white cells in a column are not allowed. So E5 is a white cell.",
      set: [[28,2]] },
    // 6
    { hint: "Suppose D6 is a shaded cell.\nThen F3, F4, F5, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow a rule is broken at F3, F4, F5 and F6: Four white cells in a column are not allowed. So D6 is a white cell.",
      set: [[33,2]] },
    // 7
    { hint: "Four white cells in a column are not allowed.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose F4 is a shaded cell.\nThen F3, F5, E6 and F6 are white cells, since the room at F3 already has its 1 shaded cells.\nNow D3 and F4 can no longer connect. So F4 is a white cell.",
      set: [[23,2]] },
    // 9
    { hint: "Four white cells in a row are not allowed.",
      set: [[20,1]] },
    // 10
    { hint: "Suppose F5 is a shaded cell.\nNow D3 and F5 can no longer connect. So F5 is a white cell.",
      set: [[29,2]] },
    // 11
    { hint: "Four white cells in a row are not allowed.",
      set: [[26,1]] },
    // 12
    { hint: "Suppose E6 is a shaded cell.\nNow D3 and E6 can no longer connect. So E6 is a white cell.",
      set: [[34,2]] },
    // 13
    { hint: "Four white cells in a column are not allowed.",
      set: [[16,1]] },
    // 14
    { hint: "Suppose F6 is a shaded cell.\nNow D3 and F6 can no longer connect. So F6 is a white cell.",
      set: [[35,2]] },
    // 15
    { hint: "Four white cells in a column are not allowed.",
      set: [[17,1]] },
    // 16
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[14,2]] },
    // 17
    { hint: "Four white cells in a row are not allowed.",
      set: [[32,1]] },
    // 18
    { hint: "Suppose B2 is a white cell.\nNow D3 and C4 can no longer connect. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 19
    { hint: "Suppose C2 is a white cell.\nNow B2 and D3 can no longer connect. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 20
    { hint: "Suppose D2 is a white cell.\nNow B2 and D3 can no longer connect. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 21
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[6,2]] },
    // 22
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose B3 is a white cell.\nNow B2 and C4 can no longer connect. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 24
    { hint: "Suppose B1 is a white cell.\nThen A1 is a shaded cell, since four white cells in a row are not allowed.\nNow A1 and B2 can no longer connect. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 25
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[19,2]] },
    // 26
    { hint: "Suppose A3 is a white cell.\nNow B1 and C4 can no longer connect. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 27
    { hint: "Suppose A4 is a white cell.\nNow B1 and C4 can no longer connect. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 28
    { hint: "This room already has its 2 shaded cells.",
      set: [[0,2]] },
    // 29
    { hint: "Suppose A5 is a white cell.\nNow B1 and C4 can no longer connect. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 30
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[30,2]] },
    // 31
    { hint: "Suppose B5 is a white cell.\nNow B1 and C4 can no longer connect. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 32
    { hint: "This room already has its 5 shaded cells.",
      set: [[31,2]] },
    // 33
    { hint: "Suppose F1 is a white cell.\nThen E1 is a shaded cell, since four white cells in a row are not allowed.\nNow B1 and E1 can no longer connect. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 34
    { hint: "Suppose F2 is a white cell.\nNow B1 and F1 can no longer connect. So F2 is a shaded cell.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
