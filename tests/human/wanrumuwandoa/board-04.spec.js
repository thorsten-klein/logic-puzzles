// Wanrumuwandoa, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAyMDIwMjAyMDMwMzAzMDAwYTBhMDQwMzAzMDMwMDAwMDQwNDAzMDMwMzAwMGIwNDA1MDMwMzA5MGIwYjA0MDUwMzAxMDEwNzA4MDgwNTA1MDYwMTA3MDcwODA1MDUwNjA2IiwibiI6Ii0xLC0xLDAsMSwxLC0xLDEsLTEsMSwwLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[27,2]] },
    // 3
    { hint: "Suppose E1 is a shaded cell.\nThen F1, G1, E2, F2, G2, E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So E1 is a white cell.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose F1 is a shaded cell.\nThen G1, E2, F2, G2, E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So F1 is a white cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose G1 is a shaded cell.\nThen E2, F2, G2, E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So G1 is a white cell.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose E2 is a shaded cell.\nThen F2, G2, E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So E2 is a white cell.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose F2 is a shaded cell.\nThen G2, E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So F2 is a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "Suppose G2 is a shaded cell.\nThen E3, F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So G2 is a white cell.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nThen D2, D3, C4 and C5 are white cells, since the room at D2 already has its 1 shaded cells.\nNow the white cells at D2 and C4 can no longer connect inside their room. So C3 is a white cell.",
      set: [[16,2]] },
    // 10
    { hint: "Suppose D3 is a shaded cell.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at D2 and C3 can no longer connect inside their room. So D3 is a white cell.",
      set: [[17,2]] },
    // 11
    { hint: "Suppose E3 is a shaded cell.\nThen F3, G3, E4, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So E3 is a white cell.",
      set: [[18,2]] },
    // 12
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 14
    { hint: "This room already has its 1 shaded cells.",
      set: [[23,2],[30,2]] },
    // 15
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[8,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 18
    { hint: "Suppose A3 is a shaded cell.\nNow the white cells at A2 and B3 can no longer connect inside their room. So A3 is a white cell.",
      set: [[14,2]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nNow two rooms share two doors: at D3 and at C4. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 22
    { hint: "Suppose F3 is a shaded cell.\nThen G3, F4 and E5 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So F3 is a white cell.",
      set: [[19,2]] },
    // 23
    { hint: "Suppose E5 is a shaded cell.\nThen G3 and F4 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at G3 and at F4. So E5 is a white cell.",
      set: [[32,2]] },
    // 24
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[39,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 28
    { hint: "Suppose D7 is a shaded cell.\nNow the white cells at D5 and E7 can no longer connect inside their room. So D7 is a white cell.",
      set: [[45,2]] },
    // 29
    { hint: "Suppose B6 is a shaded cell.\nThen C6 and C7 are white cells, since the room at B6 already has its 1 shaded cells.\nNow two rooms share two doors: at C6 and at C7. So B6 is a white cell.",
      set: [[36,2]] },
    // 30
    { hint: "Suppose C6 is a shaded cell.\nThen C7 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at B6 and C7 can no longer connect inside their room. So C6 is a white cell.",
      set: [[37,2]] },
    // 31
    { hint: "This room needs 1 shaded cells.",
      set: [[44,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 33
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[35,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 36
    { hint: "Suppose B5 is a shaded cell.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at B4 and A5 can no longer connect inside their room. So B5 is a white cell.",
      set: [[29,2]] },
    // 37
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[22,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 39
    { hint: "Suppose F7 is a shaded cell.\nThen G7 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at F6 and G7 can no longer connect inside their room. So F7 is a white cell.",
      set: [[47,2]] },
    // 40
    { hint: "This room needs 1 shaded cells.",
      set: [[48,1]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 42
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[33,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 45
    { hint: "This room needs 1 shaded cells.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
