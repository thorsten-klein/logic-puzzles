// Yajisan-Kazusan, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo4LCJjIjo4LCJuIjoiMzMsLiwxMiwuLDIyLDIxLDEzLC4sLiwuLC4sLiwuLC4sMDAsLiwxMywuLDAwLDExLDAyLC4sLiwuLC4sLiwuLC4sLiwuLDAyLC4sMjMsLiwwMywuLDAwLC4sMDAsMTAsMjEsLiwwMywuLC4sLiwuLC4sMTAsLiwwMiwuLC4sLiwxMSwxMiwuLDIwLC4sLiwwMywuLC4sMzIifX0',
  steps: [
    // 1
    { hint: "Suppose G1 is a shaded cell.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G2: This white clue must be true, but it already sees 1 shaded cell, not 0. So G1 is a white cell.",
      set: [[6,2]] },
    // 2
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[7,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at C3: This white clue must be true, but it already sees 1 shaded cell, not 0. So C2 is a white cell.",
      set: [[10,2]] },
    // 5
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at E3: This white clue must be true, but it already sees 1 shaded cell, not 0. So D3 is a white cell.",
      set: [[19,2]] },
    // 6
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at E5 is not true. So E4 is a white cell.",
      set: [[28,2]] },
    // 7
    { hint: "Suppose F4 is a shaded cell.\nThen G4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G4: This white clue must be true, but it already sees 1 shaded cell, not 0. So F4 is a white cell.",
      set: [[29,2]] },
    // 8
    { hint: "Suppose G4 is a shaded cell.\nThen G5 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G5: This white clue must be true, but it already sees 1 shaded cell, not 0. So G4 is a white cell.",
      set: [[30,2]] },
    // 9
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[27,2],[26,2],[25,2],[24,2]] },
    // 10
    { hint: "Suppose H4 is a shaded cell.\nThen H5 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at H5: This white clue must be true, but it already sees 2 shaded cells, not 1. So H4 is a white cell.",
      set: [[31,2]] },
    // 11
    { hint: "Suppose D5 is a shaded cell.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at C5 is not true. So D5 is a white cell.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose A6 is a white cell.\nThen A7 and A8 are shaded cells, since the white clue at A6 needs every open cell in its direction shaded.\nNow a rule is broken at A7 and A8: Shaded cells must never touch by a side. So A6 is a shaded cell.",
      set: [[40,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 16
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[16,2],[8,2],[0,2]] },
    // 17
    { hint: "Suppose B3 is a shaded cell.\nThen C3, E3, F3, G3 and H3 are white cells, since the white clue at A3 already sees its 1 shaded cells.\nNow the white clue at E3 is not true. So B3 is a white cell.",
      set: [[17,2]] },
    // 18
    { hint: "Suppose C3 is a shaded cell.\nThen E3, F3, G3 and H3 are white cells, since the white clue at A3 already sees its 1 shaded cells.\nNow a rule is broken at E3: This white clue must be true, but it already sees 1 shaded cell, not 0. So C3 is a white cell.",
      set: [[18,2]] },
    // 19
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[2,2]] },
    // 20
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[1,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 22
    { hint: "Suppose F1 is a shaded cell.\nThen D1 and E1 are white cells, since the white clue at A1 already sees its 3 shaded cells.\nNow a rule is broken at E1: This white clue must be true, but it can see at most 1 shaded cell, not 2. So F1 is a white cell.",
      set: [[5,2]] },
    // 23
    { hint: "Suppose C5 is a white cell.\nThen E5, F5, G5 and H5 are white cells, since the white clue at C5 already sees its 0 shaded cells.\nNow a rule is broken at A5: This white clue must be true, but it can see at most 1 shaded cell, not 2. So C5 is a shaded cell.",
      set: [[34,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 26
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[43,2],[44,2],[45,2],[46,2],[47,2]] },
    // 27
    { hint: "Suppose B7 is a shaded cell.\nThen C7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at C7: This white clue must be true, but it already sees 1 shaded cell, not 0. So B7 is a white cell.",
      set: [[49,2]] },
    // 28
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[57,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[56,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 31
    { hint: "Suppose E8 is a white cell.\nThen F8, G8 and H8 are white cells, since the white clue at E8 already sees its 0 shaded cells.\nNow the white clue at H8 is not true. So E8 is a shaded cell.",
      set: [[60,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[59,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 35
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[51,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 37
    { hint: "Suppose G7 is a shaded cell.\nThen H7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at H7: This white clue must be true, but it already sees 2 shaded cells, not 1. So G7 is a white cell.",
      set: [[54,2]] },
    // 38
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[62,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 40
    { hint: "Suppose F7 is a shaded cell.\nNow A1 and F8 can no longer connect. So F7 is a white cell.",
      set: [[53,2]] },
    // 41
    { hint: "Suppose H7 is a shaded cell.\nNow A1 and H8 can no longer connect. So H7 is a white cell.",
      set: [[55,2]] },
    // 42
    { hint: "Suppose F5 is a white cell.\nThen F2 and F3 are shaded cells, since the white clue at F1 needs every open cell in its direction shaded.\nNow a rule is broken at F2 and F3: Shaded cells must never touch by a side. So F5 is a shaded cell.",
      set: [[37,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 45
    { hint: "This white clue already sees its 2 shaded cells.",
      set: [[39,2]] },
    // 46
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[20,2],[12,2],[4,2]] },
    // 47
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[3,1]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 49
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[22,2],[14,2]] },
    // 50
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[23,2]] },
    // 51
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
