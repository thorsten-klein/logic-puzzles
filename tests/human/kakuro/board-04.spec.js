// Kakuro, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIjIyMjIyMjIyMjIyM0MjE1OCM2NSMjODQ1NjkjMzIjIyMjODkyNzE2IyMjIzYzNDE3OCMjIyMjIzE0NTkjIyMjMTIzNiMjIzkyIzI1NyMjIyMzNzk1ODYxNDIjMTUyIzY1ODE0IiwiZ3YiOlsxMiwxMywxNSwxOCwyOCwzNCwzNSwzNiwzNyw0Niw0Nyw1Nyw2NCw3MSw4Miw4OF19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 5.",
      set: [[19,5]] },
    // 2
    { hint: "This cell has only one possible digit left: 8.",
      set: [[22,8]] },
    // 3
    { hint: "This cell has only one possible digit left: 4.",
      set: [[23,4]] },
    // 4
    { hint: "This cell has only one possible digit left: 2.",
      set: [[29,2]] },
    // 5
    { hint: "This cell has only one possible digit left: 6.",
      set: [[39,6]] },
    // 6
    { hint: "This cell has only one possible digit left: 1.",
      set: [[38,1]] },
    // 7
    { hint: "This cell has only one possible digit left: 6.",
      set: [[67,6]] },
    // 8
    { hint: "This cell has only one possible digit left: 3.",
      set: [[66,3]] },
    // 9
    { hint: "This cell has only one possible digit left: 2.",
      set: [[65,2]] },
    // 10
    { hint: "This cell has only one possible digit left: 2.",
      set: [[72,2]] },
    // 11
    { hint: "This cell has only one possible digit left: 5.",
      set: [[92,5]] },
    // 12
    { hint: "This cell has only one possible digit left: 1.",
      set: [[91,1]] },
    // 13
    { hint: "This cell has only one possible digit left: 3.",
      set: [[81,3]] },
    // 14
    { hint: "This cell has only one possible digit left: 2.",
      set: [[93,2]] },
    // 15
    { hint: "This cell has only one possible digit left: 9.",
      set: [[83,9]] },
    // 16
    { hint: "This cell has only one possible digit left: 1.",
      set: [[98,1]] },
    // 17
    { hint: "The 32 across in C3–G3 can not follow the rules with 3, 6 or 7 at E3. E3 is 5 or 9.\nThe 32 across in C3–G3 can not follow the rules with 3 or 7 at F3. So F3 is 6.",
      set: [[25,6]] },
    // 18
    { hint: "This cell has only one possible digit left: 3.",
      set: [[45,3]] },
    // 19
    { hint: "The 20 down in E2–E5 can not follow the rules with 3, 6 or 7 at E2. So E2 is 1.",
      set: [[14,1]] },
    // 20
    { hint: "This cell has only one possible digit left: 8.",
      set: [[16,8]] },
    // 21
    { hint: "The 20 down in E2–E5 can not follow the rules with 9 at E3. So E3 is 5.",
      set: [[24,5]] },
    // 22
    { hint: "This cell has only one possible digit left: 9.",
      set: [[26,9]] },
    // 23
    { hint: "This cell has only one possible digit left: 6.",
      set: [[44,6]] },
    // 24
    { hint: "Digit 7 has only one possible cell left in this run.",
      set: [[48,7]] },
    // 25
    { hint: "This cell has only one possible digit left: 8.",
      set: [[49,8]] },
    // 26
    { hint: "This cell has only one possible digit left: 5.",
      set: [[58,5]] },
    // 27
    { hint: "This cell has only one possible digit left: 9.",
      set: [[59,9]] },
    // 28
    { hint: "This cell has only one possible digit left: 1.",
      set: [[56,1]] },
    // 29
    { hint: "The 9 down in H9–H10 can not follow the rules with 8 at H9. H9 is 1, 2, 5 or 6.\nThe 45 across in B9–J9 can not follow the rules with 5 or 6 at F9. So F9 is 8.",
      set: [[85,8]] },
    // 30
    { hint: "The 21 down in F7–F10 can not follow the rules with 3 or 9 at F8. F8 is 4, 5, 6 or 7.\nThe 21 down in F7–F10 can not follow the rules with 3 or 9 at F10. F10 is 4, 5, 6 or 7.\nThe 24 across in F10–J10 can not follow the rules with 2, 3, 4, 5, 6 or 7 at H10. So H10 is 8.",
      set: [[97,8]] },
    // 31
    { hint: "This cell has only one possible digit left: 1.",
      set: [[87,1]] },
    // 32
    { hint: "The 6 down in J9–J10 can not follow the rules with 5 at J9. So J9 is 2.",
      set: [[89,2]] },
    // 33
    { hint: "This cell has only one possible digit left: 4.",
      set: [[99,4]] },
    // 34
    { hint: "The 8 down in E7–E9 can not follow the rules with 3, 4, 5 or 6 at E8. So E8 is 2.",
      set: [[74,2]] },
    // 35
    { hint: "This cell has only one possible digit left: 5.",
      set: [[84,5]] },
    // 36
    { hint: "This cell has only one possible digit left: 6.",
      set: [[86,6]] },
    // 37
    { hint: "The 24 across in F10–J10 can not follow the rules with 3, 5, 7 or 9 at F10. So F10 is 6.",
      set: [[95,6]] },
    // 38
    { hint: "This cell has only one possible digit left: 5.",
      set: [[75,5]] },
    // 39
    { hint: "This cell has only one possible digit left: 7.",
      set: [[76,7]] },
    // 40
    { hint: "This cell has only one possible digit left: 5.",
      set: [[96,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
