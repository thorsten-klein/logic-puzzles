// Kakuro, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIjIyMjIyMjIyMjIyMjIzIxNjk1OCM1OCM5ODU3MzIjMTQjIzQzNiMjIzk2NDcyODMjIyMzNzk4NjI0IyMjNzUjOTcjNTkzIyMjNjM1MjgxNCMyNzkjOTgxMyMjNDgjIzMxIyMjIiwiZ3YiOlsxNCwxNSwxNiwxNywxOSwyMSwyNSwzNSwzNiw0MSw0Miw1MSw2NCw2Nyw4MV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 5.",
      set: [[18,5]] },
    // 2
    { hint: "This cell has only one possible digit left: 8.",
      set: [[22,8]] },
    // 3
    { hint: "This cell has only one possible digit left: 9.",
      set: [[24,9]] },
    // 4
    { hint: "This cell has only one possible digit left: 3.",
      set: [[28,3]] },
    // 5
    { hint: "This cell has only one possible digit left: 2.",
      set: [[29,2]] },
    // 6
    { hint: "This cell has only one possible digit left: 6.",
      set: [[37,6]] },
    // 7
    { hint: "This cell has only one possible digit left: 7.",
      set: [[61,7]] },
    // 8
    { hint: "This cell has only one possible digit left: 1.",
      set: [[31,1]] },
    // 9
    { hint: "This cell has only one possible digit left: 4.",
      set: [[32,4]] },
    // 10
    { hint: "This cell has only one possible digit left: 5.",
      set: [[62,5]] },
    // 11
    { hint: "This cell has only one possible digit left: 7.",
      set: [[52,7]] },
    // 12
    { hint: "This cell has only one possible digit left: 7.",
      set: [[65,7]] },
    // 13
    { hint: "This cell has only one possible digit left: 4.",
      set: [[91,4]] },
    // 14
    { hint: "This cell has only one possible digit left: 8.",
      set: [[92,8]] },
    // 15
    { hint: "This cell has only one possible digit left: 7.",
      set: [[82,7]] },
    // 16
    { hint: "This cell has only one possible digit left: 9.",
      set: [[83,9]] },
    // 17
    { hint: "This cell has only one possible digit left: 6.",
      set: [[73,6]] },
    // 18
    { hint: "This cell has only one possible digit left: 3.",
      set: [[95,3]] },
    // 19
    { hint: "This cell has only one possible digit left: 1.",
      set: [[96,1]] },
    // 20
    { hint: "Digit 5 has only one possible cell left in this run.",
      set: [[26,5]] },
    // 21
    { hint: "This cell has only one possible digit left: 7.",
      set: [[27,7]] },
    // 22
    { hint: "The 39 across in B5–H5 can not follow the rules with 1, 4 or 8 at H5. So H5 is 3.",
      set: [[47,3]] },
    // 23
    { hint: "The 39 across in B6–H6 can not follow the rules with 6 at E6. So E6 is 8.",
      set: [[54,8]] },
    // 24
    { hint: "The 27 down in E5–E8 can not follow the rules with 1 or 4 at E5. So E5 is 7.",
      set: [[44,7]] },
    // 25
    { hint: "This cell has only one possible digit left: 3.",
      set: [[74,3]] },
    // 26
    { hint: "The 7 down in J7–J8 can not follow the rules with 4 at J7. So J7 is 3.",
      set: [[69,3]] },
    // 27
    { hint: "This cell has only one possible digit left: 9.",
      set: [[68,9]] },
    // 28
    { hint: "This cell has only one possible digit left: 1.",
      set: [[78,1]] },
    // 29
    { hint: "This cell has only one possible digit left: 4.",
      set: [[79,4]] },
    // 30
    { hint: "This cell has only one possible digit left: 3.",
      set: [[88,3]] },
    // 31
    { hint: "Digit 5 has only one possible cell left in this run.",
      set: [[75,5]] },
    // 32
    { hint: "This cell has only one possible digit left: 2.",
      set: [[45,2]] },
    // 33
    { hint: "The 24 down in G2–G6 can not follow the rules with 4 at G5. So G5 is 8.",
      set: [[46,8]] },
    // 34
    { hint: "This cell has only one possible digit left: 4.",
      set: [[43,4]] },
    // 35
    { hint: "This cell has only one possible digit left: 9.",
      set: [[53,9]] },
    // 36
    { hint: "This cell has only one possible digit left: 6.",
      set: [[55,6]] },
    // 37
    { hint: "This cell has only one possible digit left: 2.",
      set: [[56,2]] },
    // 38
    { hint: "This cell has only one possible digit left: 4.",
      set: [[57,4]] },
    // 39
    { hint: "This cell has only one possible digit left: 9.",
      set: [[85,9]] },
    // 40
    { hint: "Digit 1 has only one possible cell left in this run.",
      set: [[87,1]] },
    // 41
    { hint: "This cell has only one possible digit left: 8.",
      set: [[77,8]] },
    // 42
    { hint: "This cell has only one possible digit left: 2.",
      set: [[76,2]] },
    // 43
    { hint: "This cell has only one possible digit left: 8.",
      set: [[86,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
