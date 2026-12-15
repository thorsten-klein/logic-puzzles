// Kakuro, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIjIyMjIyMjIyMjIzI5NCM5ODYxNyM2NTMjNDY4MzkjIyMxNjU0OSMjIyMjODEjIzMxIyMjIzc1Izg1NiMjMjg2Izc5IzM2IzU0IzE4MiM1NyM2NzQzNTEjIyMjNDY3OTEjIyMjIiwiZ3YiOlsxMSwxNSwxNiwxNyw0Myw0Nyw2MSw2NSw2OCw3MSw3NCw4MSw4M119fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 7.",
      set: [[19,7]] },
    // 2
    { hint: "This cell has only one possible digit left: 1.",
      set: [[18,1]] },
    // 3
    { hint: "This cell has only one possible digit left: 6.",
      set: [[21,6]] },
    // 4
    { hint: "This cell has only one possible digit left: 5.",
      set: [[22,5]] },
    // 5
    { hint: "This cell has only one possible digit left: 9.",
      set: [[12,9]] },
    // 6
    { hint: "This cell has only one possible digit left: 4.",
      set: [[13,4]] },
    // 7
    { hint: "This cell has only one possible digit left: 3.",
      set: [[23,3]] },
    // 8
    { hint: "This cell has only one possible digit left: 3.",
      set: [[28,3]] },
    // 9
    { hint: "This cell has only one possible digit left: 9.",
      set: [[29,9]] },
    // 10
    { hint: "This cell has only one possible digit left: 1.",
      set: [[44,1]] },
    // 11
    { hint: "This cell has only one possible digit left: 1.",
      set: [[48,1]] },
    // 12
    { hint: "This cell has only one possible digit left: 9.",
      set: [[66,9]] },
    // 13
    { hint: "This cell has only one possible digit left: 6.",
      set: [[69,6]] },
    // 14
    { hint: "This cell has only one possible digit left: 4.",
      set: [[72,4]] },
    // 15
    { hint: "This cell has only one possible digit left: 7.",
      set: [[79,7]] },
    // 16
    { hint: "This cell has only one possible digit left: 5.",
      set: [[78,5]] },
    // 17
    { hint: "This cell has only one possible digit left: 6.",
      set: [[58,6]] },
    // 18
    { hint: "This cell has only one possible digit left: 4.",
      set: [[91,4]] },
    // 19
    { hint: "This cell has only one possible digit left: 7.",
      set: [[93,7]] },
    // 20
    { hint: "Digit 7 has only one possible cell left in this run.",
      set: [[82,7]] },
    // 21
    { hint: "No simple step is left. This cell is 4.",
      set: [[25,4]] },
    // 22
    { hint: "This cell has only one possible digit left: 6.",
      set: [[26,6]] },
    // 23
    { hint: "This cell has only one possible digit left: 8.",
      set: [[27,8]] },
    // 24
    { hint: "This cell has only one possible digit left: 5.",
      set: [[35,5]] },
    // 25
    { hint: "This cell has only one possible digit left: 4.",
      set: [[36,4]] },
    // 26
    { hint: "This cell has only one possible digit left: 9.",
      set: [[37,9]] },
    // 27
    { hint: "This cell has only one possible digit left: 5.",
      set: [[57,5]] },
    // 28
    { hint: "This cell has only one possible digit left: 8.",
      set: [[56,8]] },
    // 29
    { hint: "This cell has only one possible digit left: 2.",
      set: [[76,2]] },
    // 30
    { hint: "This cell has only one possible digit left: 8.",
      set: [[75,8]] },
    // 31
    { hint: "This cell has only one possible digit left: 1.",
      set: [[86,1]] },
    // 32
    { hint: "Digit 1 has only one possible cell left in this run.",
      set: [[33,1]] },
    // 33
    { hint: "This cell has only one possible digit left: 6.",
      set: [[34,6]] },
    // 34
    { hint: "This cell has only one possible digit left: 5.",
      set: [[54,5]] },
    // 35
    { hint: "This cell has only one possible digit left: 7.",
      set: [[53,7]] },
    // 36
    { hint: "This cell has only one possible digit left: 6.",
      set: [[63,6]] },
    // 37
    { hint: "This cell has only one possible digit left: 8.",
      set: [[62,8]] },
    // 38
    { hint: "This cell has only one possible digit left: 6.",
      set: [[92,6]] },
    // 39
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[84,3]] },
    // 40
    { hint: "This cell has only one possible digit left: 5.",
      set: [[85,5]] },
    // 41
    { hint: "This cell has only one possible digit left: 9.",
      set: [[94,9]] },
    // 42
    { hint: "This cell has only one possible digit left: 1.",
      set: [[95,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
