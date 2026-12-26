// Context, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uMDExMi4uLi4uLi4uLi4xMDAuMS4uLi4uMS4wLjIuLi4uLi4wMS4uMjIuMC4uLi4uLi4uMS4xMC4wLjEifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at F1 can not have 0 shaded side neighbours. So E1 is a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose G1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at F1 can not have 0 shaded side neighbours. So G1 is a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose F2 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at F1 can not have 0 shaded side neighbours. So F2 is a white cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose H1 is a shaded cell.\nThen G2 and F1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow the 1 at H1 can not have 1 shaded corner neighbours. So H1 is a white cell.",
      set: [[7,2]] },
    // 5
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[15,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 8
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[5,1]] },
    // 9
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[12,2]] },
    // 10
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[31,2],[22,2]] },
    // 11
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[39,2],[30,2]] },
    // 12
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E3 can not have 0 shaded side neighbours. So D3 is a white cell.",
      set: [[19,2]] },
    // 13
    { hint: "Suppose F3 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E3 can not have 0 shaded side neighbours. So F3 is a white cell.",
      set: [[21,2]] },
    // 14
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[29,2],[20,2]] },
    // 15
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[28,2]] },
    // 16
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[37,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 20
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A6 can not have 0 shaded side neighbours. So A5 is a white cell.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose B6 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A6 can not have 0 shaded side neighbours. So B6 is a white cell.",
      set: [[41,2]] },
    // 22
    { hint: "Suppose A7 is a shaded cell.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A6 can not have 0 shaded side neighbours. So A7 is a white cell.",
      set: [[48,2]] },
    // 23
    { hint: "Suppose D7 is a shaded cell.\nThen D8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at D8 can not have 0 shaded side neighbours. So D7 is a white cell.",
      set: [[51,2]] },
    // 24
    { hint: "Suppose H7 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at H6 can not have 0 shaded side neighbours. So H7 is a white cell.",
      set: [[55,2]] },
    // 25
    { hint: "Suppose E8 is a shaded cell.\nThen D8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at D8 can not have 0 shaded side neighbours. So E8 is a white cell.",
      set: [[60,2]] },
    // 26
    { hint: "Suppose G8 is a shaded cell.\nThen F8 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at F8 can not have 0 shaded side neighbours. So G8 is a white cell.",
      set: [[62,2]] },
    // 27
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[63,1]] },
    // 28
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[54,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 31
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[44,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 34
    { hint: "This shaded 2 needs exactly 2 shaded corner neighbours.",
      set: [[35,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 37
    { hint: "As a white cell this 2 could not be right, so it is shaded.",
      set: [[33,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 39
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[40,2]] },
    // 40
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[49,2],[42,2]] },
    // 41
    { hint: "This shaded 2 needs exactly 2 shaded corner neighbours.",
      set: [[24,1],[26,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 44
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[11,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 47
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[47,2]] },
    // 48
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[56,2]] },
    // 49
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[57,1]] },
    // 50
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 51
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[50,2],[59,2]] },
    // 52
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[61,2]] },
    // 53
    { hint: "Suppose B3 is a shaded cell.\nNow D1 and B4 can no longer connect. So B3 is a white cell.",
      set: [[17,2]] },
    // 54
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[8,2]] },
    // 55
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[0,1],[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
