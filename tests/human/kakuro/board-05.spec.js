// Kakuro, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMSwiYyI6MTEsImciOiIjIyMjIyMjIyMjIyMjIzUzIzg2Izk4IyM4NzEjNDUzODkjIzI4NzYxNDkzNSM1NjE5Mzc4MjQjIzQzMjYjMzkxNSMjIyM2OCM1MjQ3MSMjNzk0IyMjNjI4IzI0MzUjMjg3MTQjMzE0Mjk1Nzg2IyMjIyMjODEjIyMjIiwiZ3YiOlsxNCwxNywyMCwyNCwyNSwyOCwyOSwzMCwzNSwzNiwzNywzOCwzOSw0MCw0NSw0OCw1MCw2MSw3NCw3OSw4OSw5NV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 3.",
      set: [[15,3]] },
    // 2
    { hint: "This cell has only one possible digit left: 6.",
      set: [[18,6]] },
    // 3
    { hint: "This cell has only one possible digit left: 8.",
      set: [[21,8]] },
    // 4
    { hint: "This cell has only one possible digit left: 1.",
      set: [[26,1]] },
    // 5
    { hint: "This cell has only one possible digit left: 8.",
      set: [[31,8]] },
    // 6
    { hint: "This cell has only one possible digit left: 9.",
      set: [[32,9]] },
    // 7
    { hint: "This cell has only one possible digit left: 5.",
      set: [[43,5]] },
    // 8
    { hint: "This cell has only one possible digit left: 9.",
      set: [[41,9]] },
    // 9
    { hint: "This cell has only one possible digit left: 3.",
      set: [[42,3]] },
    // 10
    { hint: "This cell has only one possible digit left: 3.",
      set: [[49,3]] },
    // 11
    { hint: "This cell has only one possible digit left: 4.",
      set: [[56,4]] },
    // 12
    { hint: "This cell has only one possible digit left: 5.",
      set: [[72,5]] },
    // 13
    { hint: "This cell has only one possible digit left: 3.",
      set: [[100,3]] },
    // 14
    { hint: "This cell has only one possible digit left: 7.",
      set: [[106,7]] },
    // 15
    { hint: "This cell has only one possible digit left: 8.",
      set: [[115,8]] },
    // 16
    { hint: "This cell has only one possible digit left: 9.",
      set: [[104,9]] },
    // 17
    { hint: "This cell has only one possible digit left: 1.",
      set: [[116,1]] },
    // 18
    { hint: "Digit 9 has only one possible cell left in this run.",
      set: [[62,9]] },
    // 19
    { hint: "The 34 down in H2–H7 can not follow the rules with 1 or 2 at H5. So H5 is 8.",
      set: [[51,8]] },
    // 20
    { hint: "This cell has only one possible digit left: 2.",
      set: [[73,2]] },
    // 21
    { hint: "The 20 across in C8–E8 can not follow the rules with 4 or 6 at D8. So D8 is 9.",
      set: [[80,9]] },
    // 22
    { hint: "This cell has only one possible digit left: 6.",
      set: [[69,6]] },
    // 23
    { hint: "This cell has only one possible digit left: 8.",
      set: [[70,8]] },
    // 24
    { hint: "This cell has only one possible digit left: 4.",
      set: [[81,4]] },
    // 25
    { hint: "Digit 8 has only one possible cell left in this run.",
      set: [[107,8]] },
    // 26
    { hint: "The 14 across in B9–E9 can not follow the rules with 1 at C9. C9 is 3 or 4.\nThe 14 across in B9–E9 can not follow the rules with 1 at D9. D9 is 3 or 4.\nThe 14 across in B9–E9 can not follow the rules with 6 at E9. So E9 is 5.",
      set: [[92,5]] },
    // 27
    { hint: "The 15 across in B6–E6 can not follow the rules with 1, 5 or 7 at C6. C6 is 3 or 6.\nThe 19 down in C3–C6 can not follow the rules with 1 or 4 at C5. So C5 is 6.",
      set: [[46,6]] },
    // 28
    { hint: "This cell has only one possible digit left: 3.",
      set: [[57,3]] },
    // 29
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[91,3]] },
    // 30
    { hint: "This cell has only one possible digit left: 4.",
      set: [[90,4]] },
    // 31
    { hint: "This cell has only one possible digit left: 1.",
      set: [[101,1]] },
    // 32
    { hint: "The 15 across in B6–E6 can not follow the rules with 1 at D6. So D6 is 2.",
      set: [[58,2]] },
    // 33
    { hint: "This cell has only one possible digit left: 6.",
      set: [[59,6]] },
    // 34
    { hint: "This cell has only one possible digit left: 4.",
      set: [[102,4]] },
    // 35
    { hint: "This cell has only one possible digit left: 1.",
      set: [[47,1]] },
    // 36
    { hint: "This cell has only one possible digit left: 2.",
      set: [[52,2]] },
    // 37
    { hint: "This cell has only one possible digit left: 4.",
      set: [[53,4]] },
    // 38
    { hint: "This cell has only one possible digit left: 2.",
      set: [[103,2]] },
    // 39
    { hint: "The 40 down in I3–I10 can not follow the rules with 5 at I6. So I6 is 1.",
      set: [[63,1]] },
    // 40
    { hint: "This cell has only one possible digit left: 5.",
      set: [[64,5]] },
    // 41
    { hint: "This cell has only one possible digit left: 6.",
      set: [[108,6]] },
    // 42
    { hint: "This cell has only one possible digit left: 5.",
      set: [[105,5]] },
    // 43
    { hint: "This cell has only one possible digit left: 2.",
      set: [[94,2]] },
    // 44
    { hint: "Digit 2 has only one possible cell left in this run.",
      set: [[86,2]] },
    // 45
    { hint: "Digit 7 has only one possible cell left in this run.",
      set: [[96,7]] },
    // 46
    { hint: "This cell has only one possible digit left: 6.",
      set: [[85,6]] },
    // 47
    { hint: "This cell has only one possible digit left: 8.",
      set: [[87,8]] },
    // 48
    { hint: "This cell has only one possible digit left: 1.",
      set: [[97,1]] },
    // 49
    { hint: "This cell has only one possible digit left: 7.",
      set: [[75,7]] },
    // 50
    { hint: "This cell has only one possible digit left: 1.",
      set: [[76,1]] },
    // 51
    { hint: "This cell has only one possible digit left: 4.",
      set: [[98,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
