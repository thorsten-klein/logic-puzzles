// Kakuro, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiIyMjIyMjIyMjIzE5NDUjIzU4IzkzODcjMjY0IzM3IyMjODEyIzY1OCMjIzczIzc0MSMjMzIjIzQ4NTIjNzM1IyMjIzE1NDk2IyMjIzg5MTQyIiwiZ3YiOlsxMSwxMiwxNiwyNCwyNSwyOCwzNywzOCw1MSw2MCw2N119fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 5.",
      set: [[13,5]] },
    // 2
    { hint: "This cell has only one possible digit left: 1.",
      set: [[10,1]] },
    // 3
    { hint: "This cell has only one possible digit left: 8.",
      set: [[17,8]] },
    // 4
    { hint: "This cell has only one possible digit left: 8.",
      set: [[21,8]] },
    // 5
    { hint: "This cell has only one possible digit left: 7.",
      set: [[22,7]] },
    // 6
    { hint: "This cell has only one possible digit left: 4.",
      set: [[26,4]] },
    // 7
    { hint: "This cell has only one possible digit left: 7.",
      set: [[29,7]] },
    // 8
    { hint: "This cell has only one possible digit left: 8.",
      set: [[33,8]] },
    // 9
    { hint: "This cell has only one possible digit left: 8.",
      set: [[39,8]] },
    // 10
    { hint: "This cell has only one possible digit left: 2.",
      set: [[52,2]] },
    // 11
    { hint: "This cell has only one possible digit left: 1.",
      set: [[34,1]] },
    // 12
    { hint: "This cell has only one possible digit left: 2.",
      set: [[35,2]] },
    // 13
    { hint: "This cell has only one possible digit left: 3.",
      set: [[44,3]] },
    // 14
    { hint: "This cell has only one possible digit left: 7.",
      set: [[43,7]] },
    // 15
    { hint: "This cell has only one possible digit left: 3.",
      set: [[61,3]] },
    // 16
    { hint: "This cell has only one possible digit left: 5.",
      set: [[62,5]] },
    // 17
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[20,3]] },
    // 18
    { hint: "This cell has only one possible digit left: 9.",
      set: [[19,9]] },
    // 19
    { hint: "Digit 1 has only one possible cell left in this run.",
      set: [[78,1]] },
    // 20
    { hint: "This cell has only one possible digit left: 4.",
      set: [[69,4]] },
    // 21
    { hint: "Digit 4 has only one possible cell left in this run.",
      set: [[79,4]] },
    // 22
    { hint: "This cell has only one possible digit left: 9.",
      set: [[70,9]] },
    // 23
    { hint: "The 12 across in B6–D6 can not follow the rules with 2, 4, 5 or 8 at B6. So B6 is 7.",
      set: [[46,7]] },
    // 24
    { hint: "This cell has only one possible digit left: 4.",
      set: [[47,4]] },
    // 25
    { hint: "This cell has only one possible digit left: 1.",
      set: [[48,1]] },
    // 26
    { hint: "This cell has only one possible digit left: 4.",
      set: [[55,4]] },
    // 27
    { hint: "This cell has only one possible digit left: 8.",
      set: [[56,8]] },
    // 28
    { hint: "This cell has only one possible digit left: 5.",
      set: [[57,5]] },
    // 29
    { hint: "This cell has only one possible digit left: 2.",
      set: [[58,2]] },
    // 30
    { hint: "This cell has only one possible digit left: 8.",
      set: [[76,8]] },
    // 31
    { hint: "The 24 across in E9–I9 can not follow the rules with 6 at F9. F9 is 5 or 9.\nThe 14 down in F8–F9 can not follow the rules with 6 or 8 at F8. So F8 is 5.",
      set: [[68,5]] },
    // 32
    { hint: "This cell has only one possible digit left: 6.",
      set: [[71,6]] },
    // 33
    { hint: "This cell has only one possible digit left: 9.",
      set: [[77,9]] },
    // 34
    { hint: "This cell has only one possible digit left: 2.",
      set: [[80,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
