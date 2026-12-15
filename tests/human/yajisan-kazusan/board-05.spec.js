// Yajisan-Kazusan, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo5LCJjIjo5LCJuIjoiLiwuLDIzLC4sMjIsLiwuLC4sMjEsLiwuLC4sLiwuLDAzLC4sMDAsLiwxMywyMCwuLDIxLC4sLiwuLDExLC4sLiwzMywuLC4sMjAsMDAsLiwuLC4sMTEsLiwuLC4sMDMsMDIsLiwuLC4sLiwuLDIzLC4sLiwuLC4sMTMsLiwwMywxMSwuLC4sMTAsMDEsLiwwMiwxMCwuLC4sMjMsLiwuLC4sLiwzMiwuLDEwLC4sMDAsLiwuLC4sMDIsLiwuIn19',
  steps: [
    // 1
    { hint: "Suppose H1 is a shaded cell.\nThen G1, I1 and H2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at H2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose B2 is a shaded cell.\nThen B1, A2, C2 and B3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at B3: This white clue must be true, but it can see at most 1 shaded cell, not 2.\nThat is not possible, so B2 must be a white cell.",
      set: [[10,2]] },
    // 3
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[19,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 7
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[21,2],[22,2],[23,2],[24,2],[25,2],[26,2]] },
    // 8
    { hint: "Suppose G2 is a shaded cell.\nThen G1, F2 and H2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so G2 must be a white cell.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose E4 is a white cell.\nThen E2 and E1 are shaded cells, since the white clue at E4 needs every open cell in its direction shaded.\nThen D1 and F1 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at E1 and E2: Shaded cells must never touch by a side.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[31,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 13
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[14,2],[5,2]] },
    // 14
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[16,2],[17,2]] },
    // 15
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[41,2],[42,2],[43,2],[44,2]] },
    // 16
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[39,2],[38,2],[37,2],[36,2]] },
    // 17
    { hint: "Suppose E6 is a shaded cell.\nThen D6, F6 and E7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at E7: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so E6 must be a white cell.",
      set: [[49,2]] },
    // 18
    { hint: "Suppose B7 is a shaded cell.\nThen B6, A7, C7 and B8 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at A7: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so B7 must be a white cell.",
      set: [[55,2]] },
    // 19
    { hint: "Suppose F8 is a shaded cell.\nThen F7, E8, G8 and F9 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F7: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so F8 must be a white cell.",
      set: [[68,2]] },
    // 20
    { hint: "Suppose C8 is a shaded cell.\nThen C7, B8, D8 and C9 are white cells, since shaded cells must never touch by a side.\nThen B9 is a shaded cell, since the white clue at B7 needs every open cell in its direction shaded.\nThen A9 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at C9: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C8 must be a white cell.",
      set: [[65,2]] },
    // 21
    { hint: "Suppose C6 is a shaded cell.\nThen B6, D6 and C7 are white cells, since shaded cells must never touch by a side.\nThen C9 is a shaded cell, since the clue at C9 can not be true any more, so its cell must be shaded.\nThen B9 and D9 are white cells, since shaded cells must never touch by a side.\nThen D7 and D8 are shaded cells, since the white clue at D3 needs every open cell in its direction shaded.\nThen E7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at D7 and D8: Shaded cells must never touch by a side.\nThat is not possible, so C6 must be a white cell.",
      set: [[47,2]] },
    // 22
    { hint: "Suppose G7 is a shaded cell.\nThen G6, F7, H7 and G8 are white cells, since shaded cells must never touch by a side.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A6 and A8 are white cells, since shaded cells must never touch by a side.\nThen A9 is a white cell, since the white clue at A5 already sees its 1 shaded cells.\nThen F9 is a white cell, since the white clue at F7 already sees its 0 shaded cells.\nNow a rule is broken at H7: This white clue must be true, but it already sees 2 shaded cells, not 0.\nThat is not possible, so G7 must be a white cell.",
      set: [[60,2]] },
    // 23
    { hint: "Suppose I7 is a shaded cell.\nThen I6, H7 and I8 are white cells, since shaded cells must never touch by a side.\nThen H6 is a shaded cell, since the clue at H6 can not be true any more, so its cell must be shaded.\nThen G6 is a white cell, since shaded cells must never touch by a side.\nThen H4, H8 and H9 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A6 and A8 are white cells, since shaded cells must never touch by a side.\nThen A9 is a white cell, since the white clue at A5 already sees its 1 shaded cells.\nNow a rule is broken at H7: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so I7 must be a white cell.",
      set: [[62,2]] },
    // 24
    { hint: "Suppose A8 is a shaded cell.\nThen A7, B8 and A9 are white cells, since shaded cells must never touch by a side.\nThen A6 is a white cell, since the white clue at A5 already sees its 1 shaded cells.\nThen C7, D7, E7, F7 and H7 are white cells, since the white clue at A7 already sees its 0 shaded cells.\nThen B9 is a shaded cell, since the white clue at B7 needs every open cell in its direction shaded.\nThen C9 is a white cell, since shaded cells must never touch by a side.\nThen E2 and E1 are white cells, since the white clue at E7 already sees its 1 shaded cells.\nThen F9 is a white cell, since the white clue at F7 already sees its 0 shaded cells.\nThen A4, A2 and A1 are white cells, since the white clue at A9 already sees its 1 shaded cells.\nThen C4, C2 and C1 are white cells, since the white clue at C9 already sees its 0 shaded cells.\nThen D1 and B1 are shaded cells, since the white clue at E1 needs every open cell in its direction shaded.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nThen G9 is a shaded cell, since the clue at G9 can not be true any more, so its cell must be shaded.\nThen G8 and H9 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[63,2]] },
    // 25
    { hint: "Suppose A7 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nThen A9 is a white cell, since the white clue at A5 already sees its 1 shaded cells.\nThen H7 is a shaded cell, since the clue at H7 can not be true any more, so its cell must be shaded.\nThen H6 and H8 are white cells, since shaded cells must never touch by a side.\nThen H4 and H9 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen I6 is a shaded cell, since the white clue at H6 needs every open cell in its direction shaded.\nThen I4 and I1 are white cells, since the white clue at I7 already sees its 1 shaded cells.\nThen C4 and G4 are shaded cells, since the white clue at B4 needs every open cell in its direction shaded.\nThen A4, A2 and A1 are white cells, since the white clue at A9 already sees its 1 shaded cells.\nThen C9 is a shaded cell, since the clue at C9 can not be true any more, so its cell must be shaded.\nThen B9 and D9 are white cells, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since the white clue at B7 needs every open cell in its direction shaded.\nThen G9 is a shaded cell, since the clue at G9 can not be true any more, so its cell must be shaded.\nThen G8 and F9 are white cells, since shaded cells must never touch by a side.\nThen E8 and D8 are shaded cells, since the white clue at H8 needs every open cell in its direction shaded.\nThen D7 and E7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at D8 and E8: Shaded cells must never touch by a side.\nThat is not possible, so A7 must be a white cell.",
      set: [[54,2]] },
    // 26
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[56,2],[57,2],[58,2],[59,2],[61,2]] },
    // 27
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[13,2],[4,2]] },
    // 28
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[77,2]] },
    // 29
    { hint: "Suppose D6 is a white cell.\nThen D8 and D9 are shaded cells, since the white clue at D3 needs every open cell in its direction shaded.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at D8 and D9: Shaded cells must never touch by a side.\nThat is not possible, so D6 must be a shaded cell.",
      set: [[48,1]] },
    // 30
    { hint: "Suppose F6 is a shaded cell.\nThen G6 is a white cell, since shaded cells must never touch by a side.\nThen H6 and I6 are white cells, since the white clue at C6 already sees its 2 shaded cells.\nNow a rule is broken at H6: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so F6 must be a white cell.",
      set: [[50,2]] },
    // 31
    { hint: "Suppose G6 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nThen I6 is a white cell, since the white clue at C6 already sees its 2 shaded cells.\nNow a rule is broken at H6: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so G6 must be a white cell.",
      set: [[51,2]] },
    // 32
    { hint: "Suppose D8 is a white cell.\nThen D9 is a shaded cell, since the white clue at D3 needs every open cell in its direction shaded.\nThen C9 and E9 are white cells, since shaded cells must never touch by a side.\nThen C4, C2 and C1 are white cells, since the white clue at C9 already sees its 0 shaded cells.\nThen G9 is a shaded cell, since the clue at G9 can not be true any more, so its cell must be shaded.\nThen G8 and H9 are white cells, since shaded cells must never touch by a side.\nThen H8 is a shaded cell, since the clue at H8 can not be true any more, so its cell must be shaded.\nThen I8 is a white cell, since shaded cells must never touch by a side.\nThen H4 and H6 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen G4 and I4 are shaded cells, since the white clue at B4 needs every open cell in its direction shaded.\nThen I6 is a shaded cell, since the white clue at C6 needs every open cell in its direction shaded.\nNow a rule is broken at I7: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so D8 must be a shaded cell.",
      set: [[66,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[67,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[75,2]] },
    // 35
    { hint: "Suppose I8 is a shaded cell.\nThen H8 and I9 are white cells, since shaded cells must never touch by a side.\nThen G8 is a white cell, since the white clue at C8 already sees its 2 shaded cells.\nNow a rule is broken at H8: This white clue must be true, but it can see at most 2 shaded cells, not 3.\nThat is not possible, so I8 must be a white cell.",
      set: [[71,2]] },
    // 36
    { hint: "Suppose H9 is a shaded cell.\nThen H8, G9 and I9 are white cells, since shaded cells must never touch by a side.\nThen H4 and H6 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen I6 is a shaded cell, since the white clue at C6 needs every open cell in its direction shaded.\nThen I4 and I1 are white cells, since the white clue at I7 already sees its 1 shaded cells.\nNow a rule is broken at I1: This white clue must be true, but it can see at most 1 shaded cell, not 2.\nThat is not possible, so H9 must be a white cell.",
      set: [[79,2]] },
    // 37
    { hint: "Suppose I1 is a shaded cell.\nThen I6 and I4 are white cells, since the white clue at I7 already sees its 1 shaded cells.\nThen H6 is a shaded cell, since the white clue at C6 needs every open cell in its direction shaded.\nThen H4 and H8 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen C4 and G4 are shaded cells, since the white clue at B4 needs every open cell in its direction shaded.\nThen G8 is a shaded cell, since the white clue at C8 needs every open cell in its direction shaded.\nThen G9 is a white cell, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since the white clue at H8 needs every open cell in its direction shaded.\nThen B9 is a white cell, since shaded cells must never touch by a side.\nThen C9 is a shaded cell, since the clue at C9 can not be true any more, so its cell must be shaded.\nNow a rule is broken at G9: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 38
    { hint: "Suppose I9 is a white cell.\nThen I4 and I6 are shaded cells, since the white clue at I1 needs every open cell in its direction shaded.\nThen H4 and H6 are white cells, since shaded cells must never touch by a side.\nThen H8 is a shaded cell, since the white clue at H3 needs every open cell in its direction shaded.\nThen G8 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at I7: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so I9 must be a shaded cell.",
      set: [[80,1]] },
    // 39
    { hint: "Suppose C4 is a shaded cell.\nThen C9 is a shaded cell, since the clue at C9 can not be true any more, so its cell must be shaded.\nThen B9 is a white cell, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since the white clue at B7 needs every open cell in its direction shaded.\nThen G9 is a shaded cell, since the clue at G9 can not be true any more, so its cell must be shaded.\nThen G8 is a white cell, since shaded cells must never touch by a side.\nThen H8 is a shaded cell, since the white clue at C8 needs every open cell in its direction shaded.\nThen H4 and H6 are white cells, since the white clue at H3 already sees its 1 shaded cells.\nThen I6 is a shaded cell, since the white clue at C6 needs every open cell in its direction shaded.\nThen I4 is a white cell, since the white clue at I1 already sees its 2 shaded cells.\nThen G4 is a shaded cell, since the white clue at B4 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[29,2]] },
    // 40
    { hint: "Suppose G4 is a white cell.\nThen H4 and I4 are shaded cells, since the white clue at B4 needs every open cell in its direction shaded.\nNow a rule is broken at H4 and I4: Shaded cells must never touch by a side.\nThat is not possible, so G4 must be a shaded cell.",
      set: [[33,1]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 42
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[35,1]] },
    // 43
    { hint: "This white clue already sees its 2 shaded cells.",
      set: [[53,2]] },
    // 44
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[52,1]] },
    // 45
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[70,2]] },
    // 46
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[69,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[78,2]] },
    // 48
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[64,1]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[73,2]] },
    // 50
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[76,2],[74,2],[72,2]] },
    // 51
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[45,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 53
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[27,2],[9,2],[0,2]] },
    // 54
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[11,2],[2,2]] },
    // 55
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[3,1],[6,1]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 57
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
