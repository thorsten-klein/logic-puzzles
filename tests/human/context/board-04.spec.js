// Context, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4yLi4uLjAuLi4wMS4uMS4uMC4uLjEwLi4uMi4yLi4uLjAxLi4uLjEuLi4uMTAyLjEuMS4yLi4uLi4uLi4uLi4uLjAuMS4xMDAwLjEwLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose F1 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at G1 can not have 0 shaded side neighbours. So F1 is a white cell.",
      set: [[5,2]] },
    // 2
    { hint: "Suppose H1 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at G1 can not have 0 shaded side neighbours. So H1 is a white cell.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose I1 is a shaded cell.\nThen I2 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I2 can not have 0 shaded side neighbours. So I1 is a white cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at B2 can not have 0 shaded side neighbours. So A2 is a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose A1 is a white cell.\nThen B2 and C1 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at B2 can not have 0 shaded corner neighbours. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 7
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[10,2]] },
    // 8
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[2,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 11
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[19,2]] },
    // 12
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[20,2],[12,2]] },
    // 13
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E3 can not have 0 shaded side neighbours. So E2 is a white cell.",
      set: [[13,2]] },
    // 14
    { hint: "Suppose G2 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at G1 can not have 0 shaded side neighbours. So G2 is a white cell.",
      set: [[15,2]] },
    // 15
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E3 can not have 0 shaded side neighbours. So D3 is a white cell.",
      set: [[21,2]] },
    // 16
    { hint: "Suppose F3 is a shaded cell.\nThen E3 is a shaded cell, since as a white cell this 0 could not be right, so it is shaded.\nNow a rule is broken at E3 and F3: Shaded cells must never touch by a side. So F3 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[14,1]] },
    // 18
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[6,2]] },
    // 19
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[22,2]] },
    // 20
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[30,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 24
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[48,2],[38,2],[40,2]] },
    // 25
    { hint: "Suppose H2 is a shaded cell.\nThen I2 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I2 can not have 0 shaded side neighbours. So H2 is a white cell.",
      set: [[16,2]] },
    // 26
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[26,2]] },
    // 27
    { hint: "Suppose F4 is a shaded cell.\nThen G4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at G4 can not have 0 shaded side neighbours. So F4 is a white cell.",
      set: [[32,2]] },
    // 28
    { hint: "Suppose H4 is a shaded cell.\nThen G4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at G4 can not have 0 shaded side neighbours. So H4 is a white cell.",
      set: [[34,2]] },
    // 29
    { hint: "Suppose I4 is a white cell.\nThen I2 and H3 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at I2 can not have 0 shaded corner neighbours. So I4 is a shaded cell.",
      set: [[35,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 31
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[25,2],[43,2],[33,2]] },
    // 32
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[17,1]] },
    // 33
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[24,2],[42,2]] },
    // 34
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[4,1]] },
    // 35
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[53,2]] },
    // 36
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A6 can not have 0 shaded side neighbours. So A5 is a white cell.",
      set: [[36,2]] },
    // 37
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[28,2]] },
    // 38
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[37,1],[27,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 41
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[45,2]] },
    // 42
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[54,2]] },
    // 43
    { hint: "Suppose I7 is a shaded cell.\nThen I8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I8 can not have 0 shaded side neighbours. So I7 is a white cell.",
      set: [[62,2]] },
    // 44
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[52,2]] },
    // 45
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[61,1],[51,1]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[70,2]] },
    // 49
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[41,2],[59,2],[49,2]] },
    // 50
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[79,2],[69,2],[71,2]] },
    // 51
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[80,2]] },
    // 52
    { hint: "Suppose A8 is a shaded cell.\nThen A9 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A9 can not have 0 shaded side neighbours. So A8 is a white cell.",
      set: [[63,2]] },
    // 53
    { hint: "Suppose C8 is a shaded cell.\nThen D8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at D8 can not have 0 shaded side neighbours. So C8 is a white cell.",
      set: [[65,2]] },
    // 54
    { hint: "Suppose E8 is a shaded cell.\nThen D8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at D8 can not have 0 shaded side neighbours. So E8 is a white cell.",
      set: [[67,2]] },
    // 55
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[75,2]] },
    // 56
    { hint: "Suppose B9 is a shaded cell.\nThen A9 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A9 can not have 0 shaded side neighbours. So B9 is a white cell.",
      set: [[73,2]] },
    // 57
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[64,2],[72,2],[74,2]] },
    // 58
    { hint: "Suppose F9 is a shaded cell.\nThen E9 is a shaded cell, since as a white cell this 0 could not be right, so it is shaded.\nNow a rule is broken at E9 and F9: Shaded cells must never touch by a side. So F9 is a white cell.",
      set: [[77,2]] },
    // 59
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[68,1]] },
    // 60
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[76,2]] },
    // 61
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[66,1]] },
    // 62
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 63
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[47,1]] },
    // 64
    { hint: "Shaded cells must never touch by a side.",
      set: [[56,2]] },
    // 65
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[55,2]] },
    // 66
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[58,2]] },
    // 67
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
