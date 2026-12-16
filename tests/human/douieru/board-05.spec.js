// Douieru, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('douieru', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZG91aWVydSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMjAwMDAxMDAwMDAwMjAwMjAwMDEwMDIwMDAwMDAxMDAwMDMwMjAwMjAwMDAwMDEwMDAwMTAwMDAwMjAwMDMifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[1,9,17,18]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[32,40,48,49,50]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[11,12,13,14,22]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[19,20,21,29,37]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,8,16,24,25,26,27,28]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[33,41,42,43]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[51,56,57,58,59]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[23,30,31]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[6,7,15]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[2,3,4,5,10]], remove: [] },
    // 11
    { hint: "This clue fits in only one piece.",
      add: [[45,52,53]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[34,35,36,44]], remove: [] },
    // 13
    { hint: "This clue fits in only one piece.",
      add: [[47,55,60,61,62,63]], remove: [] },
    // 14
    { hint: "This clue fits in only one piece.",
      add: [[38,39,46,54]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
