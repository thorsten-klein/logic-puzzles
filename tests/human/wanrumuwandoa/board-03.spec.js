// Wanrumuwandoa, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMDAwMDMwMzAzMDEwMDA3MDAwNjAzMDMwMTAxMDcwYjA2MDIwMjAxMDEwYTA1MDgwODAyMDEwYTBhMDQwODA4MDIwOTA5MGEwYTBhMDgwODA5MDkwYTBhMGEwODA4IiwibiI6IjMsMSwwLC0xLC0xLC0xLDAsMSwtMSwtMSwxLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[19,2],[20,2],[27,2],[34,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[11,2],[18,2]] },
    // 3
    { hint: "Suppose F4 is a white cell.\nNow two rooms share two doors: at F3 and at F4. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 6
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[41,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 9
    { hint: "Suppose E5 is a shaded cell.\nNow the white cells at E4 and F5 can no longer connect inside their room. So E5 is a white cell.",
      set: [[32,2]] },
    // 10
    { hint: "Suppose E6 is a white cell.\nNow two rooms share two doors: at E5 and at E6. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 13
    { hint: "This room already has its 1 shaded cells.",
      set: [[23,2],[29,2],[30,2],[37,2],[44,2],[45,2]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow two rooms share two doors: at B4 and at B4. So B4 is a shaded cell.",
      set: [[22,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 17
    { hint: "This room already has its 1 shaded cells.",
      set: [[7,2],[14,2],[28,2]] },
    // 18
    { hint: "Suppose B2 is a white cell.\nNow two rooms share two doors: at A2 and at B2. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 21
    { hint: "This room needs 1 shaded cells.",
      set: [[16,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 23
    { hint: "Suppose D5 is a white cell.\nNow two rooms share two doors: at C5 and at D5. So D5 is a shaded cell.",
      set: [[31,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose B6 is a white cell.\nNow two rooms share two doors: at B5 and at B6. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 28
    { hint: "Suppose A7 is a shaded cell.\nNow the white cells at A6 and B7 can no longer connect inside their room. So A7 is a white cell.",
      set: [[42,2]] },
    // 29
    { hint: "Suppose F7 is a shaded cell.\nNow the white cells at E4 and G7 can no longer connect inside their room. So F7 is a white cell.",
      set: [[47,2]] },
    // 30
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at B1 and D1 can no longer connect inside their room. So C1 is a white cell.",
      set: [[2,2]] },
    // 31
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 33
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1]] },
    // 34
    { hint: "Suppose E1 is a shaded cell.\nNow B1 and A2 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 35
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
