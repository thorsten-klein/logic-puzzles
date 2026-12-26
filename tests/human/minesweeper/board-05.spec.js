// Minesweeper, board 05 (size 14), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 5, {
  size: 14,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjE0LCJjIjoxNCwiZyI6Ii4uLjAuMS4uMC4xLi4uLjAuLi4uMi4uLi4uMi4uLi4uLjEuLi4xLjMuLjIuLi4xLi4uMi4uLi4yLi4xLjIuLjQyMzMyLi4uMi4uMi4uMy4uLi4xLi4uLjIuLi4uLi4uLi4uMS4yMi4uMzIwMC4uLjAuLi4uLi4uLi4uMDExLjAuLi4uLjQuLi4yLi4uLi4wLi4wLi40Li4uLi4uLi4uLi4yLi4uLjIyMTAuLjAuLi4wLi4yLi4uLi4uLi4uMS4uLi4yLjAifX0',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[2,2],[4,2],[16,2],[17,2],[18,2]] },
    // 2
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[7,2],[9,2],[21,2],[22,2],[23,2]] },
    // 3
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[0,2],[1,2],[14,2],[28,2],[29,2],[30,2]] },
    // 4
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[91,2],[92,2],[93,2],[119,2],[120,2],[121,2]] },
    // 5
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[90,1],[118,1]] },
    // 6
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[94,2],[108,2]] },
    // 7
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[96,2],[97,2],[110,2],[125,2]] },
    // 8
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[109,2],[135,2],[137,2]] },
    // 9
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[138,1]] },
    // 10
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[139,2]] },
    // 11
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[112,2],[113,2],[127,2],[140,2],[141,2]] },
    // 12
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[128,2],[129,2],[143,2],[155,2],[156,2],[157,2]] },
    // 13
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[130,2],[131,2],[144,2],[146,2],[158,2],[159,2]] },
    // 14
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[117,1],[133,1],[147,1]] },
    // 15
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[89,2],[103,2]] },
    // 16
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[154,2],[169,2],[182,2],[183,2]] },
    // 17
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[170,2],[172,2],[184,2],[185,2],[186,2]] },
    // 18
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[161,2],[162,2],[174,2],[176,2],[189,2],[190,2]] },
    // 19
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[173,1]] },
    // 20
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[187,2]] },
    // 21
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[180,2],[181,2],[194,2]] },
    // 22
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[179,1],[192,1]] },
    // 23
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[163,2],[164,2],[177,2],[191,2]] },
    // 24
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[134,1],[149,1]] },
    // 25
    { hint: "Suppose C4 is a mine.\nThen B4, D4, B5, D5, C6 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So C4 is a safe cell.",
      set: [[44,2]] },
    // 26
    { hint: "Suppose D4 is a mine.\nThen B4, B5, D5, C6 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So D4 is a safe cell.",
      set: [[45,2]] },
    // 27
    { hint: "Suppose G4 is a safe cell.\nThen H4, G5, G6 and I6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at G5, G6, I6 and G7: This 3 already has its 3 mines. The other cells around it are safe. So G4 is a mine.",
      set: [[48,1]] },
    // 28
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[19,2],[32,2],[34,2],[47,2]] },
    // 29
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[6,1]] },
    // 30
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[35,1]] },
    // 31
    { hint: "Suppose H4 is a safe cell.\nThen G5, G6 and I6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at G5, G6, I6 and G7: This 3 already has its 3 mines. The other cells around it are safe. So H4 is a mine.",
      set: [[49,1]] },
    // 32
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[36,2],[51,2]] },
    // 33
    { hint: "Suppose K4 is a safe cell.\nThen I6, J6 and K6 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at H4, I6 and J6: This 2 already has its 2 mines. The other cells around it are safe. So K4 is a mine.",
      set: [[52,1]] },
    // 34
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[24,2],[38,2]] },
    // 35
    { hint: "Suppose M4 is a mine.\nThen L4, M5, K6 and L6 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at J4, K4, L4, J5, L5, J6, K6 and L6: This 3 needs a mine in every open cell around it. So M4 is a safe cell.",
      set: [[54,2]] },
    // 36
    { hint: "Suppose A5 is a safe cell.\nThen B4 and B5 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at B4 and B5: This 1 already has its mine. The other cells around it are safe. So A5 is a mine.",
      set: [[56,1]] },
    // 37
    { hint: "Suppose D5 is a mine.\nThen B4, B5, C6 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So D5 is a safe cell.",
      set: [[59,2]] },
    // 38
    { hint: "Suppose M5 is a mine.\nThen L4, K6 and L6 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at J4, K4, L4, J5, L5, J6, K6 and L6: This 3 needs a mine in every open cell around it. So M5 is a safe cell.",
      set: [[68,2]] },
    // 39
    { hint: "Suppose C6 is a mine.\nThen B4, B5 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So C6 is a safe cell.",
      set: [[72,2]] },
    // 40
    { hint: "Suppose D6 is a mine.\nThen B4 and B5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So D6 is a safe cell.",
      set: [[73,2]] },
    // 41
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[61,1],[75,1]] },
    // 42
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[31,2]] },
    // 43
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[88,2]] },
    // 44
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[86,1],[102,1]] },
    // 45
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[57,2],[70,2],[84,2],[85,2]] },
    // 46
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[43,1]] },
    // 47
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[99,1]] },
    // 48
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[114,2],[115,2]] },
    // 49
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[116,2]] },
    // 50
    { hint: "Suppose K6 is a safe cell.\nThen I6 and J6 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at H4, I6 and J6: This 2 already has its 2 mines. The other cells around it are safe. So K6 is a mine.",
      set: [[80,1]] },
    // 51
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[53,2],[81,2]] },
    // 52
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[25,1],[40,1]] },
    // 53
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[11,2]] },
    // 54
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[12,2],[13,2],[27,2],[41,2]] },
    // 55
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[69,1]] },
    // 56
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[79,1]] },
    // 57
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[78,2]] },
    // 58
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[62,1],[76,1]] },
    // 59
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[83,2],[95,2]] },
    // 60
    { hint: "Suppose L11 is a mine.\nThen M11 and N11 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at M11, N11, M12, M13 and N13: This 1 needs a mine in every open cell around it. So L11 is a safe cell.",
      set: [[151,2]] },
    // 61
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[150,1]] },
    // 62
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[152,2]] },
    // 63
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[153,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
