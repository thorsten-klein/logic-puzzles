// Creek, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uMC4xLi4xMC4yNDIuLi4wLi4uLjMuLi4xMS4xMC4uLjEuMC4xLjEuLi4uLi4uMS4uLi4xMy4xMC4yLjIuLi4yLjIuLjMyMi4xMS4uLjAwLi4uLi4uLjEuLi4uMTEyMjAuLjAuMC4xLi4uLjEuLi4uLi4xLjAifX0',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[4,2],[5,2]] },
    // 2
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[9,1]] },
    // 3
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[0,2],[10,2]] },
    // 4
    { hint: "This 4 needs every open cell around it shaded.",
      set: [[2,1],[3,1],[12,1],[13,1]] },
    // 5
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[1,2],[11,2]] },
    // 6
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[14,2]] },
    // 7
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[7,2],[8,2],[17,2],[18,2]] },
    // 8
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[6,1]] },
    // 9
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[21,1],[22,1]] },
    // 10
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[19,2],[29,2]] },
    // 11
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[28,1]] },
    // 12
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[23,2],[32,2],[33,2]] },
    // 13
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[24,2],[25,2],[34,2],[35,2]] },
    // 14
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[38,2],[39,2]] },
    // 15
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[43,2],[44,2],[53,2],[54,2]] },
    // 16
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[63,2],[64,2],[73,2],[74,2]] },
    // 17
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[52,1],[62,1]] },
    // 18
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[42,2]] },
    // 19
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[65,2],[75,2]] },
    // 20
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[55,1],[56,1],[66,1]] },
    // 21
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[45,2],[46,2]] },
    // 22
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[36,1]] },
    // 23
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[26,2],[27,2],[37,2]] },
    // 24
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[16,1]] },
    // 25
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[15,2]] },
    // 26
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[57,2],[67,2]] },
    // 27
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[58,1],[68,1]] },
    // 28
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[79,1],[89,1]] },
    // 29
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[78,2],[88,2]] },
    // 30
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[80,2],[90,2]] },
    // 31
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[82,2],[83,2],[92,2],[93,2]] },
    // 32
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[84,2],[85,2],[94,2],[95,2]] },
    // 33
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[91,1]] },
    // 34
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[99,2]] },
    // 35
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[20,2]] },
    // 36
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[30,2]] },
    // 37
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[59,2]] },
    // 38
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[69,1]] },
    // 39
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[49,2]] },
    // 40
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[97,1]] },
    // 41
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[86,2],[87,2],[96,2]] },
    // 42
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[77,1]] },
    // 43
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[76,2]] },
    // 44
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[98,2]] },
    // 45
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[47,2]] },
    // 46
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[48,1]] },
    // 47
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[51,1]] },
    // 48
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[41,1]] },
    // 49
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[60,2]] },
    // 50
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[70,1]] },
    // 51
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[40,2]] },
    // 52
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[50,1]] },
    // 53
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[61,2]] },
    // 54
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[31,2]] },
    // 55
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[71,2]] },
    // 56
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[72,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
