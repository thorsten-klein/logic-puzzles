// Wanrumuwandoa, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjA2MDAwMDAwMDMwMzAxMGYwMDAwMDAwMDAzMGMwMTAxMDIwMDBkMGQwYzBjMDEwNzAyMDAwZDA0MGEwNzA3MDcwMjAyMGQwYTBhMGEwNzA3MDUwMjBkMGEwYTA5MDkwODA1MGUwYjBhMGEwYTA5MDgwZTBlMGIwYjBhMGEwODA4IiwibiI6Ii0xLC0xLDEsMSwtMSwtMSwtMSwwLC0xLDEsNCwtMSwtMSwtMSwxLDEifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[23,2],[29,2],[30,2],[31,2],[38,2],[39,2]] },
    // 2
    { hint: "This room needs 1 shaded cells.",
      set: [[7,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 5
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[22,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose F5 is a white cell.\nNow two rooms share two doors: at F4 and at F5. So F5 is a shaded cell.",
      set: [[37,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nThen F1 and E2 are white cells, since the room at E1 already has its 1 shaded cells.\nNow the white cells at F1 and E2 can no longer connect inside their room. So E1 is a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose A4 is a shaded cell.\nThen A3, A5, B5 and B6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow the white cells at A3 and A5 can no longer connect inside their room. So A4 is a white cell.",
      set: [[24,2]] },
    // 13
    { hint: "Suppose A5 is a shaded cell.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at A4 and B5 can no longer connect inside their room. So A5 is a white cell.",
      set: [[32,2]] },
    // 14
    { hint: "Suppose B5 is a shaded cell.\nThen B6 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at A4 and B6 can no longer connect inside their room. So B5 is a white cell.",
      set: [[33,2]] },
    // 15
    { hint: "Suppose B4 is a white cell.\nNow two rooms share two doors: at A4 and at B4. So B4 is a shaded cell.",
      set: [[25,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 18
    { hint: "Suppose B2 is a shaded cell.\nThen B1 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at B1 and B3 can no longer connect inside their room. So B2 is a white cell.",
      set: [[9,2]] },
    // 19
    { hint: "Suppose C3 is a shaded cell.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at D3 and C4 can no longer connect inside their room. So C3 is a white cell.",
      set: [[18,2]] },
    // 20
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 23
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[19,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 26
    { hint: "Suppose B1 is a shaded cell.\nNow the white cells at C1 and B2 can no longer connect inside their room. So B1 is a white cell.",
      set: [[1,2]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nNow the white cells at B1 and D2 can no longer connect inside their room. So D1 is a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[12,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 30
    { hint: "This room already has its 1 shaded cells.",
      set: [[5,2]] },
    // 31
    { hint: "Suppose C5 is a shaded cell.\nThen C6 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at C3 and C6 can no longer connect inside their room. So C5 is a white cell.",
      set: [[34,2]] },
    // 32
    { hint: "Suppose G6 is a shaded cell.\nThen G7 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at F6 and G7 can no longer connect inside their room. So G6 is a white cell.",
      set: [[46,2]] },
    // 33
    { hint: "This room needs 1 shaded cells.",
      set: [[54,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[62,2]] },
    // 37
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[44,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 40
    { hint: "Suppose D5 is a shaded cell.\nNow the white cells at E5 and D6 can no longer connect inside their room. So D5 is a white cell.",
      set: [[35,2]] },
    // 41
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[28,1]] },
    // 42
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[42,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 45
    { hint: "This room needs 1 shaded cells.",
      set: [[16,1]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 47
    { hint: "Suppose A1 is a white cell.\nNow two rooms share two doors: at A1 and at A1. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 48
    { hint: "Suppose A6 is a white cell.\nNow two rooms share two doors: at A5 and at A6. So A6 is a shaded cell.",
      set: [[40,1]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 50
    { hint: "Suppose D7 is a shaded cell.\nNow the white cells at D5 and E7 can no longer connect inside their room. So D7 is a white cell.",
      set: [[51,2]] },
    // 51
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[59,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 54
    { hint: "This room needs 4 shaded cells.",
      set: [[61,1]] },
    // 55
    { hint: "Suppose H6 is a shaded cell.\nNow B1 and H7 can no longer connect. So H6 is a white cell.",
      set: [[47,2]] },
    // 56
    { hint: "Suppose H8 is a shaded cell.\nNow the white cells at H6 and G8 can no longer connect inside their room. So H8 is a white cell.",
      set: [[63,2]] },
    // 57
    { hint: "Suppose A8 is a shaded cell.\nThen B7 and B8 are white cells, since the room at B7 already has its 1 shaded cells.\nNow two rooms share two doors: at B7 and at B8. So A8 is a white cell.",
      set: [[56,2]] },
    // 58
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
