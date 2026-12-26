// Context, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiMS4uLi4uLi4xMS4uLi4uMTIuLi4wLjIuLi4xLi4uMS4uLjEuLjIwLi4uMS4wLi4uLi4uMi4uMC4uMDIuLjMuLi4uLi4uLi4xLi4uLi4wMC4uMDEwLjIuMS4uLi4uLjEwLi4xMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A3 can not have 0 shaded side neighbours. So A2 is a white cell.",
      set: [[10,2]] },
    // 2
    { hint: "Suppose B3 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A3 can not have 0 shaded side neighbours. So B3 is a white cell.",
      set: [[21,2]] },
    // 3
    { hint: "Suppose I3 is a shaded cell.\nThen I4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I4 can not have 0 shaded side neighbours. So I3 is a white cell.",
      set: [[28,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A3 can not have 0 shaded side neighbours. So A4 is a white cell.",
      set: [[30,2]] },
    // 5
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E5 can not have 0 shaded side neighbours. So E4 is a white cell.",
      set: [[34,2]] },
    // 6
    { hint: "Suppose H4 is a shaded cell.\nThen I4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I4 can not have 0 shaded side neighbours. So H4 is a white cell.",
      set: [[37,2]] },
    // 7
    { hint: "Suppose J4 is a shaded cell.\nThen I4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I4 can not have 0 shaded side neighbours. So J4 is a white cell.",
      set: [[39,2]] },
    // 8
    { hint: "Suppose D5 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E5 can not have 0 shaded side neighbours. So D5 is a white cell.",
      set: [[43,2]] },
    // 9
    { hint: "Suppose F5 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E5 can not have 0 shaded side neighbours. So F5 is a white cell.",
      set: [[45,2]] },
    // 10
    { hint: "Suppose I5 is a shaded cell.\nThen I4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at I4 can not have 0 shaded side neighbours. So I5 is a white cell.",
      set: [[48,2]] },
    // 11
    { hint: "Suppose E6 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E5 can not have 0 shaded side neighbours. So E6 is a white cell.",
      set: [[54,2]] },
    // 12
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[44,2],[64,2],[53,2],[55,2]] },
    // 13
    { hint: "Suppose G6 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H6 can not have 0 shaded side neighbours. So G6 is a white cell.",
      set: [[56,2]] },
    // 14
    { hint: "Suppose I6 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H6 can not have 0 shaded side neighbours. So I6 is a white cell.",
      set: [[58,2]] },
    // 15
    { hint: "Suppose J6 is a white cell.\nThen I7 and H6 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at H6 can not have 0 shaded corner neighbours. So J6 is a shaded cell.",
      set: [[59,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 18
    { hint: "Suppose H7 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H6 can not have 0 shaded side neighbours. So H7 is a white cell.",
      set: [[67,2]] },
    // 19
    { hint: "Suppose B8 is a shaded cell.\nThen B9 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at B9 can not have 0 shaded side neighbours. So B8 is a white cell.",
      set: [[71,2]] },
    // 20
    { hint: "Suppose B7 is a shaded cell.\nThen B9, A8 and C8 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow the 3 at B7 can not have 3 shaded corner neighbours. So B7 is a white cell.",
      set: [[61,2]] },
    // 21
    { hint: "This white 3 needs exactly 3 shaded side neighbours.",
      set: [[51,1],[60,1],[62,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[70,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[72,2]] },
    // 28
    { hint: "This shaded 2 needs exactly 2 shaded corner neighbours.",
      set: [[40,2],[42,2]] },
    // 29
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[32,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 33
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[20,1]] },
    // 34
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[11,2]] },
    // 35
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[0,2]] },
    // 36
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[1,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 38
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[81,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[80,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[82,2]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[91,2]] },
    // 42
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[90,2],[92,2]] },
    // 43
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[83,2]] },
    // 44
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[73,2],[93,2],[84,2]] },
    // 45
    { hint: "Suppose G8 is a shaded cell.\nThen H8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H8 can not have 0 shaded side neighbours. So G8 is a white cell.",
      set: [[76,2]] },
    // 46
    { hint: "Suppose I8 is a shaded cell.\nThen H8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H8 can not have 0 shaded side neighbours. So I8 is a white cell.",
      set: [[78,2]] },
    // 47
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[68,2],[88,2],[77,2],[79,2]] },
    // 48
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[57,1]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 50
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[46,2],[66,2]] },
    // 51
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[87,2]] },
    // 52
    { hint: "Suppose G4 is a white cell.\nThen H3 and I4 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at I4 can not have 0 shaded corner neighbours. So G4 is a shaded cell.",
      set: [[36,1]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 54
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 55
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[16,2],[25,2],[27,2]] },
    // 56
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[24,1]] },
    // 57
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 58
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 59
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[12,1]] },
    // 60
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 61
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[38,1]] },
    // 62
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[29,2]] },
    // 63
    { hint: "Suppose D1 is a shaded cell.\nNow A1 and C1 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 64
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the 1 at F2 can not be right, white or shaded. So E1 is a white cell.",
      set: [[4,2]] },
    // 65
    { hint: "Suppose G1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the 1 at F2 can not be right, white or shaded. So G1 is a white cell.",
      set: [[6,2]] },
    // 66
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[15,1],[17,1]] },
    // 67
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 68
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 69
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 70
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[9,2]] },
    // 71
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[8,1]] },
    // 72
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[19,2]] },
    // 73
    { hint: "Suppose F9 is a shaded cell.\nThen F10 is a shaded cell, since as a white cell this 0 could not be right, so it is shaded.\nNow a rule is broken at F9 and F10: Shaded cells must never touch by a side. So F9 is a white cell.",
      set: [[85,2]] },
    // 74
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[94,2]] },
    // 75
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[95,1]] },
    // 76
    { hint: "Shaded cells must never touch by a side.",
      set: [[96,2]] },
    // 77
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[86,2]] },
    // 78
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[75,1]] },
    // 79
    { hint: "Shaded cells must never touch by a side.",
      set: [[65,2]] },
    // 80
    { hint: "Shaded cells must never touch by a side.",
      set: [[74,2]] },
    // 81
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[97,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
