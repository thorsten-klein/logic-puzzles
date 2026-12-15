// Hashiwokakero, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6MTAsImMiOjEwLCJpIjoiNDkuNCwxOS4xLDQ3LjUsODcuMyw4NC40LDcuNCw0NC4zLDQuMywxLjMsODEuNCwyMS40LDYxLjIsOTkuNCwyNS4zLDQxLjMsNzUuMiw5NS4zLDkzLjMsOTAuNCw3MC4zLDUwLjIsNTMuMSJ9fQ',
  steps: [
    // 1
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[1,1]] },
    // 2
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[0,1],[2,1]] },
    // 3
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[3,1],[4,1]] },
    // 4
    { hint: "This 4 needs every bridge it can still get.",
      set: [[5,2],[8,2]] },
    // 5
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[10,1]] },
    // 6
    { hint: "This 3 needs every bridge it can still get.",
      set: [[11,2]] },
    // 7
    { hint: "This 4 needs every bridge it can still get.",
      set: [[12,2],[15,2]] },
    // 8
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[17,1]] },
    // 9
    { hint: "This 4 needs every bridge it can still get.",
      set: [[0,2],[20,2]] },
    // 10
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[13,1],[16,1]] },
    // 11
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[14,1]] },
    // 12
    { hint: "This 3 needs every bridge it can still get.",
      set: [[16,2]] },
    // 13
    { hint: "This 3 needs every bridge it can still get.",
      set: [[17,2]] },
    // 14
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[21,1]] },
    // 15
    { hint: "This 4 needs every bridge it can still get.",
      set: [[22,2],[24,2]] },
    // 16
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[26,1]] },
    // 17
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[25,1]] },
    // 18
    { hint: "This 5 needs every bridge it can still get.",
      set: [[3,2]] },
    // 19
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
