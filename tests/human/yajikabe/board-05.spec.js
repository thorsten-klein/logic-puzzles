// Yajikabe, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjksImMiOjksIm4iOiI1MywuLC4sLiwuLC4sMTMsLiwuLC4sLiwuLC4sMzIsLiwuLC4sLiw2MSwzMywuLC4sLiwuLC4sMjIsLiwuLC4sLiwuLC4sNTIsLiwuLDcyLC4sLiwuLC4sMTAsLiwuLDMxLC4sLiwuLDExLC4sMzMsLiwxMSwuLC4sLiwuLC4sLiwyMiwuLC4sLiw1MCwuLDQwLC4sLiwuLC4sLiwuLDYyLC4sLiwxMiwuLDIyLC4sLiwyMiwuIn19',
  steps: [
    // 1
    { hint: "This 6 needs more shaded cells in its direction.",
      set: [[27,1],[36,1],[45,1],[54,1],[63,1],[72,1]] },
    // 2
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[31,1],[30,1],[29,1],[28,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 4
    { hint: "This 7 needs more shaded cells in its direction.",
      set: [[34,1],[33,1]] },
    // 5
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[22,2],[4,2]] },
    // 6
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[52,1],[61,1],[70,1]] },
    // 7
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[50,1],[53,1]] },
    // 8
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[44,1],[26,1],[17,1],[8,1]] },
    // 9
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[7,2]] },
    // 10
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[1,1],[2,1],[3,1],[5,1]] },
    // 11
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[73,2]] },
    // 12
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[75,1]] },
    // 13
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[78,2],[77,2]] },
    // 14
    { hint: "Suppose F2 is a white cell.\nNow B1 and F1 can no longer connect. So F2 is a shaded cell.",
      set: [[14,1]] },
    // 15
    { hint: "Suppose G2 is a white cell.\nNow B1 and I1 can no longer connect. So G2 is a shaded cell.",
      set: [[15,1]] },
    // 16
    { hint: "Suppose H2 is a white cell.\nNow B1 and I1 can no longer connect. So H2 is a shaded cell.",
      set: [[16,1]] },
    // 17
    { hint: "Suppose G3 is a white cell.\nNow B1 and F1 can no longer connect. So G3 is a shaded cell.",
      set: [[24,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 19
    { hint: "Suppose F5 is a white cell.\nNow B1 and F1 can no longer connect. So F5 is a shaded cell.",
      set: [[41,1]] },
    // 20
    { hint: "Suppose G5 is a white cell.\nNow B1 and F1 can no longer connect. So G5 is a shaded cell.",
      set: [[42,1]] },
    // 21
    { hint: "Suppose F7 is a white cell.\nNow B1 and F1 can no longer connect. So F7 is a shaded cell.",
      set: [[59,1]] },
    // 22
    { hint: "Suppose D8 is a white cell.\nNow B1 and F1 can no longer connect. So D8 is a shaded cell.",
      set: [[66,1]] },
    // 23
    { hint: "Suppose E8 is a white cell.\nNow B1 and F1 can no longer connect. So E8 is a shaded cell.",
      set: [[67,1]] },
    // 24
    { hint: "Suppose F8 is a white cell.\nNow B1 and F1 can no longer connect. So F8 is a shaded cell.",
      set: [[68,1]] },
    // 25
    { hint: "Suppose I9 is a shaded cell.\nNow B1 and I9 can no longer connect. So I9 is a white cell.",
      set: [[80,2]] },
    // 26
    { hint: "Suppose A2 is a white cell.\nThen D2, C2 and B2 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow a rule is broken at C1, D1, C2 and D2: No 2×2 block may be all shaded. So A2 is a shaded cell.",
      set: [[9,1]] },
    // 27
    { hint: "Suppose B2 is a white cell.\nNow B1 and A2 can no longer connect. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 28
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 29
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[12,1]] },
    // 30
    { hint: "Suppose D3 is a white cell.\nNow B1 and F1 can no longer connect. So D3 is a shaded cell.",
      set: [[21,1]] },
    // 31
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 32
    { hint: "Suppose B7 is a shaded cell.\nThen D7 and C7 are white cells, since this 2 already sees its 2 shaded cells.\nNow B1 and F1 can no longer connect. So B7 is a white cell.",
      set: [[55,2]] },
    // 33
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[46,1]] },
    // 34
    { hint: "Suppose D5 is a white cell.\nNow B1 and F1 can no longer connect. So D5 is a shaded cell.",
      set: [[39,1]] },
    // 35
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 36
    { hint: "Suppose D6 is a white cell.\nNow B1 and F1 can no longer connect. So D6 is a shaded cell.",
      set: [[48,1]] },
    // 37
    { hint: "Suppose D7 is a white cell.\nNow B1 and F1 can no longer connect. So D7 is a shaded cell.",
      set: [[57,1]] },
    // 38
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[56,2]] },
    // 39
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[65,1]] },
    // 40
    { hint: "This 6 already sees its 6 shaded cells.",
      set: [[69,2]] },
    // 41
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
