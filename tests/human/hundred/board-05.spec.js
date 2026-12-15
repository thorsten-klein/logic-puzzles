// Hundred, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjE1OTI1MTEzNTUyMTE4MzQxMzQ4MjM5ODQiLCJmIjoiMTAsMCwwLDAsMCwxMCwwLDM5LDE1LDAsMjMsMTcsMCwwLDAsMzQsMCwzMywwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 25.",
      set: [[3,25]] },
    // 2
    { hint: "No simple step is left. This cell is 51.",
      set: [[4,51]] },
    // 3
    { hint: "No simple step is left. This cell is 31.",
      set: [[6,31]] },
    // 4
    { hint: "No simple step is left. This cell is 10.",
      set: [[12,10]] },
    // 5
    { hint: "No simple step is left. This cell is 18.",
      set: [[13,18]] },
    // 6
    { hint: "No simple step is left. This cell is 32.",
      set: [[14,32]] },
    // 7
    { hint: "No simple step is left. This cell is 11.",
      set: [[16,11]] },
    // 8
    { hint: "No simple step is left. This cell is 14.",
      set: [[18,14]] },
    // 9
    { hint: "No simple step is left. This cell is 23.",
      set: [[20,23]] },
    // 10
    { hint: "No simple step is left. This cell is 36.",
      set: [[21,36]] },
    // 11
    { hint: "No simple step is left. This cell is 28.",
      set: [[23,28]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
