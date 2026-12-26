// Slash Pack, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NiwiTiI6NCwiZyI6IjIuLi4xMjMuLi40MzQuLjIuLi4xLi40LjIuLi4uMzE0My4uMSIsImYiOiIwMzIwMDAwMDAwMDAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The regions around D2 can not follow the rules with a \"/\" line or empty at D2. So D2 is a \"\\\" line.",
      set: [[9,2]] },
    // 2
    { hint: "The regions around D1 can not follow the rules with a \"/\" line or a \"\\\" line at D1. So D1 is empty.",
      set: [[3,3]] },
    // 3
    { hint: "The regions around C2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.",
      set: [[8,1]] },
    // 4
    { hint: "The corner at the bottom right of D2 can not follow the rules with a \"/\" line or empty at E3. So E3 is a \"\\\" line.",
      set: [[16,2]] },
    // 5
    { hint: "The regions around A4 can not follow the rules with a \"/\" line or empty at A4. So A4 is a \"\\\" line.",
      set: [[18,2]] },
    // 6
    { hint: "The corner at the bottom right of E3 can not follow the rules with a \"/\" line or empty at F4. So F4 is a \"\\\" line.",
      set: [[23,2]] },
    // 7
    { hint: "The corner at the bottom right of A4 can not follow the rules with a \"/\" line or empty at B5. So B5 is a \"\\\" line.",
      set: [[25,2]] },
    // 8
    { hint: "The corner at the bottom right of B5 can not follow the rules with a \"\\\" line or empty at C5. So C5 is a \"/\" line.",
      set: [[26,1]] },
    // 9
    { hint: "The corner at the bottom right of A1 can not follow the rules with a \"\\\" line at B2. B2 is a \"/\" line or empty.\nThe corner at the bottom right of B1 can not follow the rules with a \"/\" line at B2. So B2 is empty.",
      set: [[7,3]] },
    // 10
    { hint: "The corner at the bottom right of A2 can not follow the rules with a \"\\\" line at B3. B3 is a \"/\" line or empty.\nThe corner at the bottom right of A3 can not follow the rules with a \"/\" line at B3. So B3 is empty.",
      set: [[13,3]] },
    // 11
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"/\" line or empty at C3. So C3 is a \"\\\" line.",
      set: [[14,2]] },
    // 12
    { hint: "The corner at the bottom right of B3 can not follow the rules with a \"\\\" line at C4. C4 is a \"/\" line or empty.\nThe corner at the bottom right of B4 can not follow the rules with a \"/\" line at C4. So C4 is empty.",
      set: [[20,3]] },
    // 13
    { hint: "The corner at the bottom right of C3 can not follow the rules with a \"/\" line or empty at D4. So D4 is a \"\\\" line.",
      set: [[21,2]] },
    // 14
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"/\" line or empty at D5. So D5 is a \"\\\" line.",
      set: [[27,2]] },
    // 15
    { hint: "The corner at the bottom right of D4 can not follow the rules with a \"/\" line or empty at E5. So E5 is a \"\\\" line.",
      set: [[28,2]] },
    // 16
    { hint: "The corner at the bottom right of E5 can not follow the rules with a \"\\\" line or empty at E6. So E6 is a \"/\" line.",
      set: [[34,1]] },
    // 17
    { hint: "The corner at the bottom right of D5 can not follow the rules with a \"\\\" line or empty at D6. So D6 is a \"/\" line.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
