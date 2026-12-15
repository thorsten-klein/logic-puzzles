// Hashiwokakero, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6MTAsImMiOjEwLCJpIjoiNDkuMyw5LjIsNDYuNCw0My41LDczLjQsNzcuMiwxMy40LDE3LjEsNDAuMywxMS4zLDAuMSw2MC4zLDI2LjIsODAuMyw4OS4xLDU3LjEsNS4xLDgyLjMsNzEuMiwzMS4xLDUxLjEsODQuMiJ9fQ',
  steps: [
    // 1
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[7,1],[11,1]] },
    // 2
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[12,1]] },
    // 3
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[10,1],[15,1]] },
    // 4
    { hint: "This 2 needs every bridge it can still get.",
      set: [[16,2]] },
    // 5
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[17,1]] },
    // 6
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[5,1]] },
    // 7
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[1,1]] },
    // 8
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[20,1]] },
    // 9
    { hint: "This 3 needs every bridge it can still get.",
      set: [[11,2]] },
    // 10
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[21,1]] },
    // 11
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[6,1]] },
    // 12
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[14,1]] },
    // 13
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[3,1],[4,1]] },
    // 14
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[19,1]] },
    // 15
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[0,1]] },
    // 16
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[2,1]] },
    // 17
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[9,1]] },
    // 18
    { hint: "This 5 needs every bridge it can still get.",
      set: [[4,2]] },
    // 19
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[18,1]] },
    // 20
    { hint: "This 3 needs every bridge it can still get.",
      set: [[15,2]] },
    // 21
    { hint: "This 3 needs every bridge it can still get.",
      set: [[20,2]] },
    // 22
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
