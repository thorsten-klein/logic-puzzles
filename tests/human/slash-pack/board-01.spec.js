// Slash Pack, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NSwiTiI6NCwiZyI6IjMuLjI0MjEuMTMuLi4uLi4yLi4uMzQxLjQiLCJmIjoiMDAxMDAwMDAwMDAwMDAxMTAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The regions around B1 can not follow the rules with a \"\\\" line at B1. So B1 is empty.",
      set: [[1,3]] },
    // 2
    { hint: "The corner at the bottom right of B1 can not follow the rules with a \"/\" line or empty at C2. So C2 is a \"\\\" line.",
      set: [[7,2]] },
    // 3
    { hint: "The corner at the bottom right of A3 can not follow the rules with a \"\\\" line at B3. So B3 is a \"/\" line.",
      set: [[11,1]] },
    // 4
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"/\" line or empty at C3. So C3 is a \"\\\" line.",
      set: [[12,2]] },
    // 5
    { hint: "The corner at the bottom right of C2 can not follow the rules with a \"/\" line or empty at D3. So D3 is a \"\\\" line.",
      set: [[13,2]] },
    // 6
    { hint: "The corner at the bottom right of B4 can not follow the rules with a \"/\" line at C4. So C4 is empty.",
      set: [[17,3]] },
    // 7
    { hint: "The corner at the bottom right of C3 can not follow the rules with a \"/\" line or empty at D4. So D4 is a \"\\\" line.",
      set: [[18,2]] },
    // 8
    { hint: "The regions around A3 can not follow the rules with a \"\\\" line at A3. So A3 is empty.",
      set: [[10,3]] },
    // 9
    { hint: "The regions around E4 can not follow the rules with a \"/\" line or a \"\\\" line at E4. So E4 is empty.",
      set: [[19,3]] },
    // 10
    { hint: "The corner at the bottom right of D4 can not follow the rules with empty at D5. So D5 is a \"/\" line.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
