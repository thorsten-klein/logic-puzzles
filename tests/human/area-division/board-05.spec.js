// Area Division, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMDAwMDAwMDExMDAwMTAxMDEwMDAxMDAxMDAwMDEwMDAwMDEwMDAxMDAxMTEwMTAwMTAwMDAwMDAwMTAwMDAiLCJ4IjoiMzM0MjM0MjQ0MTEyNDMxMzE0MTI0MjEzMjEzMzI0MTIyNDQ0MTMzNDEzMjExMTIxMzMxMjQyMzM0MjMxNDI0MiJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[1,2,3,9]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[0,8,16,24]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[44,52,53,54]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,10,11,12]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,13,21,22]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[6,7,14,15]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[38,39,45,46]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[47,55,62,63]], remove: [] },
    // 9
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[23,29,30,31]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[20,28,36,37]], remove: [] },
    // 11
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[58,59,60,61]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[27,35,43,51]], remove: [] },
    // 13
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[17,18,19,26]], remove: [] },
    // 14
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[34,42,49,50]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[25,32,33,41]], remove: [] },
    // 16
    { hint: "This clue fits in only one piece.",
      add: [[40,48,56,57]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
