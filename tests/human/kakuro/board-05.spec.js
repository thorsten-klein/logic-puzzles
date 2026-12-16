// Kakuro, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMSwiYyI6MTEsImciOiIjIyMjIyMjIyMjIyM2OSMjIyM1MzcjIzcyIyMjIzM1MTgjMzc5NjUjMjE5NyMjNTMyOTE3OCMjIzc2IzcyOTg0IyMjNjgxNSM2OSMjIyMyNDUjNjg0NTEjIzUzNDY5NzE4MiMjNDE3OTgzNjIjIyMjIzY4MzUjIyMjIiwiZ3YiOlsxOCwxOSwyMywyOSwzMCwzNSwzNiwzNyw0MCw0Niw0OCw0OSw1MCw1Niw2MSw2Nyw2OCw3OCw3OSw4Miw4Myw4NCw5MCw5MV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 7.",
      set: [[20,7]] },
    // 2
    { hint: "This cell has only one possible digit left: 2.",
      set: [[24,2]] },
    // 3
    { hint: "This cell has only one possible digit left: 3.",
      set: [[47,3]] },
    // 4
    { hint: "This cell has only one possible digit left: 6.",
      set: [[57,6]] },
    // 5
    { hint: "This cell has only one possible digit left: 9.",
      set: [[13,9]] },
    // 6
    { hint: "This cell has only one possible digit left: 6.",
      set: [[12,6]] },
    // 7
    { hint: "This cell has only one possible digit left: 3.",
      set: [[34,3]] },
    // 8
    { hint: "This cell has only one possible digit left: 5.",
      set: [[38,5]] },
    // 9
    { hint: "This cell has only one possible digit left: 2.",
      set: [[60,2]] },
    // 10
    { hint: "This cell has only one possible digit left: 5.",
      set: [[80,5]] },
    // 11
    { hint: "This cell has only one possible digit left: 1.",
      set: [[101,1]] },
    // 12
    { hint: "Digit 5 has only one possible cell left in this run.",
      set: [[85,5]] },
    // 13
    { hint: "This cell has only one possible digit left: 1.",
      set: [[86,1]] },
    // 14
    { hint: "This cell has only one possible digit left: 2.",
      set: [[97,2]] },
    // 15
    { hint: "Digit 1 has only one possible cell left in this run.",
      set: [[95,1]] },
    // 16
    { hint: "The 24 down in B6–B10 can not follow the rules with 8 at B9. So B9 is 5.",
      set: [[89,5]] },
    // 17
    { hint: "This cell has only one possible digit left: 4.",
      set: [[100,4]] },
    // 18
    { hint: "The 39 down in G5–G11 can not follow the rules with 2, 6 or 7 at G10. So G10 is 3.",
      set: [[105,3]] },
    // 19
    { hint: "Digit 5 has only one possible cell left in this run.",
      set: [[116,5]] },
    // 20
    { hint: "The 21 down in I2–I6 can not follow the rules with 4, 6, 7, 8 or 9 at I4. So I4 is 1.",
      set: [[41,1]] },
    // 21
    { hint: "This cell has only one possible digit left: 9.",
      set: [[42,9]] },
    // 22
    { hint: "This cell has only one possible digit left: 1.",
      set: [[31,1]] },
    // 23
    { hint: "This cell has only one possible digit left: 8.",
      set: [[32,8]] },
    // 24
    { hint: "This cell has only one possible digit left: 7.",
      set: [[43,7]] },
    // 25
    { hint: "Digit 4 has only one possible cell left in this run.",
      set: [[63,4]] },
    // 26
    { hint: "This cell has only one possible digit left: 8.",
      set: [[52,8]] },
    // 27
    { hint: "This cell has only one possible digit left: 7.",
      set: [[51,7]] },
    // 28
    { hint: "Digit 7 has only one possible cell left in this run.",
      set: [[59,7]] },
    // 29
    { hint: "This cell has only one possible digit left: 8.",
      set: [[62,8]] },
    // 30
    { hint: "This cell has only one possible digit left: 5.",
      set: [[70,5]] },
    // 31
    { hint: "This cell has only one possible digit left: 1.",
      set: [[69,1]] },
    // 32
    { hint: "Digit 2 has only one possible cell left in this run.",
      set: [[107,2]] },
    // 33
    { hint: "This cell has only one possible digit left: 8.",
      set: [[96,8]] },
    // 34
    { hint: "The 15 across in G7–H7 can not follow the rules with 7 at G7. So G7 is 6.",
      set: [[72,6]] },
    // 35
    { hint: "This cell has only one possible digit left: 9.",
      set: [[73,9]] },
    // 36
    { hint: "This cell has only one possible digit left: 7.",
      set: [[94,7]] },
    // 37
    { hint: "This cell has only one possible digit left: 9.",
      set: [[93,9]] },
    // 38
    { hint: "This cell has only one possible digit left: 6.",
      set: [[92,6]] },
    // 39
    { hint: "This cell has only one possible digit left: 6.",
      set: [[106,6]] },
    // 40
    { hint: "Digit 6 has only one possible cell left in this run.",
      set: [[113,6]] },
    // 41
    { hint: "This cell has only one possible digit left: 7.",
      set: [[102,7]] },
    // 42
    { hint: "This cell has only one possible digit left: 8.",
      set: [[104,8]] },
    // 43
    { hint: "This cell has only one possible digit left: 9.",
      set: [[103,9]] },
    // 44
    { hint: "This cell has only one possible digit left: 8.",
      set: [[114,8]] },
    // 45
    { hint: "This cell has only one possible digit left: 3.",
      set: [[115,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
