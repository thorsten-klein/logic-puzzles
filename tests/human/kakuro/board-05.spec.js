// Kakuro, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMSwiYyI6MTEsImciOiIjIyMjIyMjIyMjIyMjIyMjIyMjNzgjIzc1MjYjIyMyNDYjMjc0OTEzIyMxNyMjIyMjMjEjNzMjIzYyOTUzIzMxIyMjNTkxNzQyNjgzIyMzNTgxNzk0Izk1IzI0NSM5NDE1NjMjMTM2NDg3Mjk1IyMjIzMyNTY5ODcjIiwiZ3YiOlsxOSwyMywyNCw1Niw1Nyw1OCw1OSw2Miw2Nyw2OCw3MCw3Miw3OCw3OSw4MCw4Myw4OSw5MCw5Myw5Nl19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 8.",
      set: [[20,8]] },
    // 2
    { hint: "This cell has only one possible digit left: 6.",
      set: [[26,6]] },
    // 3
    { hint: "This cell has only one possible digit left: 2.",
      set: [[25,2]] },
    // 4
    { hint: "This cell has only one possible digit left: 2.",
      set: [[30,2]] },
    // 5
    { hint: "This cell has only one possible digit left: 2.",
      set: [[34,2]] },
    // 6
    { hint: "This cell has only one possible digit left: 7.",
      set: [[35,7]] },
    // 7
    { hint: "This cell has only one possible digit left: 4.",
      set: [[36,4]] },
    // 8
    { hint: "This cell has only one possible digit left: 9.",
      set: [[37,9]] },
    // 9
    { hint: "This cell has only one possible digit left: 1.",
      set: [[50,1]] },
    // 10
    { hint: "This cell has only one possible digit left: 3.",
      set: [[39,3]] },
    // 11
    { hint: "This cell has only one possible digit left: 1.",
      set: [[38,1]] },
    // 12
    { hint: "This cell has only one possible digit left: 2.",
      set: [[49,2]] },
    // 13
    { hint: "This cell has only one possible digit left: 3.",
      set: [[60,3]] },
    // 14
    { hint: "This cell has only one possible digit left: 1.",
      set: [[63,1]] },
    // 15
    { hint: "This cell has only one possible digit left: 1.",
      set: [[81,1]] },
    // 16
    { hint: "This cell has only one possible digit left: 5.",
      set: [[91,5]] },
    // 17
    { hint: "This cell has only one possible digit left: 1.",
      set: [[100,1]] },
    // 18
    { hint: "This cell has only one possible digit left: 3.",
      set: [[101,3]] },
    // 19
    { hint: "No simple step is left. This cell is 4.",
      set: [[31,4]] },
    // 20
    { hint: "This cell has only one possible digit left: 6.",
      set: [[32,6]] },
    // 21
    { hint: "This cell has only one possible digit left: 7.",
      set: [[43,7]] },
    // 22
    { hint: "This cell has only one possible digit left: 1.",
      set: [[42,1]] },
    // 23
    { hint: "This cell has only one possible digit left: 3.",
      set: [[53,3]] },
    // 24
    { hint: "This cell has only one possible digit left: 7.",
      set: [[52,7]] },
    // 25
    { hint: "This cell has only one possible digit left: 8.",
      set: [[74,8]] },
    // 26
    { hint: "No simple step is left. This cell is 1.",
      set: [[69,1]] },
    // 27
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[75,3]] },
    // 28
    { hint: "No simple step is left. This cell is 4.",
      set: [[71,4]] },
    // 29
    { hint: "This cell has only one possible digit left: 6.",
      set: [[73,6]] },
    // 30
    { hint: "Digit 4 has only one possible cell left in this run.",
      set: [[84,4]] },
    // 31
    { hint: "This cell has only one possible digit left: 7.",
      set: [[82,7]] },
    // 32
    { hint: "No simple step is left. This cell is 9.",
      set: [[86,9]] },
    // 33
    { hint: "This cell has only one possible digit left: 5.",
      set: [[87,5]] },
    // 34
    { hint: "This cell has only one possible digit left: 3.",
      set: [[98,3]] },
    // 35
    { hint: "No simple step is left. This cell is 4.",
      set: [[94,4]] },
    // 36
    { hint: "Digit 6 has only one possible cell left in this run.",
      set: [[97,6]] },
    // 37
    { hint: "This cell has only one possible digit left: 1.",
      set: [[95,1]] },
    // 38
    { hint: "No simple step is left. This cell is 6.",
      set: [[102,6]] },
    // 39
    { hint: "This cell has only one possible digit left: 3.",
      set: [[113,3]] },
    // 40
    { hint: "No simple step is left. This cell is 4.",
      set: [[103,4]] },
    // 41
    { hint: "This cell has only one possible digit left: 2.",
      set: [[114,2]] },
    // 42
    { hint: "Digit 2 has only one possible cell left in this run.",
      set: [[106,2]] },
    // 43
    { hint: "This cell has only one possible digit left: 9.",
      set: [[117,9]] },
    // 44
    { hint: "This cell has only one possible digit left: 8.",
      set: [[118,8]] },
    // 45
    { hint: "This cell has only one possible digit left: 9.",
      set: [[107,9]] },
    // 46
    { hint: "Digit 8 has only one possible cell left in this run.",
      set: [[104,8]] },
    // 47
    { hint: "This cell has only one possible digit left: 5.",
      set: [[115,5]] },
    // 48
    { hint: "Digit 6 has only one possible cell left in this run.",
      set: [[116,6]] },
    // 49
    { hint: "This cell has only one possible digit left: 7.",
      set: [[105,7]] },
    // 50
    { hint: "This cell has only one possible digit left: 5.",
      set: [[108,5]] },
    // 51
    { hint: "This cell has only one possible digit left: 7.",
      set: [[119,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
