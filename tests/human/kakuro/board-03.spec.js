// Kakuro, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiIyMjIyMjIyMjIyMzODY3NDU5IyM4NjMyOTQ3IyMjIzcxIzYyIzc1IzE1IyMjIzM5ODIjIyMjIzU0OSMxNzUzIzYxMjg1OTM0Izg2MzU5Izk3IiwiZ3YiOlsxMiwxMywxNiwyNSwzNyw0Niw0Nyw1NSw1Niw2MV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 6.",
      set: [[21,6]] },
    // 2
    { hint: "This cell has only one possible digit left: 6.",
      set: [[34,6]] },
    // 3
    { hint: "This cell has only one possible digit left: 2.",
      set: [[35,2]] },
    // 4
    { hint: "This cell has only one possible digit left: 5.",
      set: [[38,5]] },
    // 5
    { hint: "This cell has only one possible digit left: 9.",
      set: [[57,9]] },
    // 6
    { hint: "This cell has only one possible digit left: 7.",
      set: [[60,7]] },
    // 7
    { hint: "This cell has only one possible digit left: 9.",
      set: [[69,9]] },
    // 8
    { hint: "No simple step is left. This cell is 3.",
      set: [[11,3]] },
    // 9
    { hint: "This cell has only one possible digit left: 8.",
      set: [[20,8]] },
    // 10
    { hint: "No simple step is left. This cell is 7.",
      set: [[14,7]] },
    // 11
    { hint: "This cell has only one possible digit left: 9.",
      set: [[17,9]] },
    // 12
    { hint: "This cell has only one possible digit left: 4.",
      set: [[15,4]] },
    // 13
    { hint: "This cell has only one possible digit left: 9.",
      set: [[24,9]] },
    // 14
    { hint: "This cell has only one possible digit left: 7.",
      set: [[26,7]] },
    // 15
    { hint: "No simple step is left. This cell is 3.",
      set: [[22,3]] },
    // 16
    { hint: "This cell has only one possible digit left: 2.",
      set: [[23,2]] },
    // 17
    { hint: "No simple step is left. This cell is 7.",
      set: [[31,7]] },
    // 18
    { hint: "This cell has only one possible digit left: 1.",
      set: [[32,1]] },
    // 19
    { hint: "This cell has only one possible digit left: 5.",
      set: [[41,5]] },
    // 20
    { hint: "This cell has only one possible digit left: 1.",
      set: [[40,1]] },
    // 21
    { hint: "This cell has only one possible digit left: 2.",
      set: [[49,2]] },
    // 22
    { hint: "This cell has only one possible digit left: 8.",
      set: [[48,8]] },
    // 23
    { hint: "No simple step is left. This cell is 1.",
      set: [[59,1]] },
    // 24
    { hint: "This cell has only one possible digit left: 3.",
      set: [[62,3]] },
    // 25
    { hint: "No simple step is left. This cell is 6.",
      set: [[64,6]] },
    // 26
    { hint: "This cell has only one possible digit left: 8.",
      set: [[73,8]] },
    // 27
    { hint: "Digit 6 has only one possible cell left in this run.",
      set: [[74,6]] },
    // 28
    { hint: "This cell has only one possible digit left: 1.",
      set: [[65,1]] },
    // 29
    { hint: "No simple step is left. This cell is 2.",
      set: [[66,2]] },
    // 30
    { hint: "This cell has only one possible digit left: 3.",
      set: [[75,3]] },
    // 31
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[70,3]] },
    // 32
    { hint: "This cell has only one possible digit left: 9.",
      set: [[79,9]] },
    // 33
    { hint: "This cell has only one possible digit left: 7.",
      set: [[80,7]] },
    // 34
    { hint: "This cell has only one possible digit left: 4.",
      set: [[71,4]] },
    // 35
    { hint: "No simple step is left. This cell is 8.",
      set: [[67,8]] },
    // 36
    { hint: "This cell has only one possible digit left: 5.",
      set: [[68,5]] },
    // 37
    { hint: "This cell has only one possible digit left: 5.",
      set: [[76,5]] },
    // 38
    { hint: "This cell has only one possible digit left: 9.",
      set: [[77,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
