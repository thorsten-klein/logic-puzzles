// Slash Pack, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NiwiTiI6NCwiZyI6Ii4zLi4uLjQuLjEyNDIxLi4uLi4zLjMyLi4uLi4uNDEzMjQuMSIsImYiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The regions around A1 can not follow the rules with a \"/\" line or empty at A1. So A1 is a \"\\\" line.",
      set: [[0,2]] },
    // 2
    { hint: "The corner at the bottom right of A1 can not follow the rules with a \"/\" line or empty at B2. So B2 is a \"\\\" line.",
      set: [[7,2]] },
    // 3
    { hint: "The corner at the bottom right of E3 can not follow the rules with a \"/\" line at E3. So E3 is a \"\\\" line.",
      set: [[16,2]] },
    // 4
    { hint: "The corner at the bottom right of D2 can not follow the rules with a \"\\\" line or empty at D3. So D3 is a \"/\" line.",
      set: [[15,1]] },
    // 5
    { hint: "The regions around F3 can not follow the rules with a \"/\" line at F3. So F3 is empty.",
      set: [[17,3]] },
    // 6
    { hint: "Suppose F1 is a \"/\" line. Then:\nThe corner at the bottom right of E1 can not follow the rules with a \"/\" line or empty at E1. So E1 is a \"\\\" line.\nNow the regions around C1 can not be filled by the rules.\nSo F1 is not a \"/\" line.\nSo F1 is empty.",
      set: [[5,3]] },
    // 7
    { hint: "Suppose E1 is a \"/\" line. Then:\nThe corner at the bottom right of D1 can not follow the rules with a \"/\" line or empty at D1. So D1 is a \"\\\" line.\nNow the regions around C1 can not be filled by the rules.\nSo E1 is not a \"/\" line.\nSo E1 is empty.",
      set: [[4,3]] },
    // 8
    { hint: "Suppose D1 is a \"/\" line. Then:\nThe regions around C1 can not follow the rules with a \"\\\" line at C1. C1 is a \"/\" line or empty.\nThe corner at the bottom right of C1 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.\nThe corner at the bottom right of C2 can not follow the rules with a \"/\" line at C3. So C3 is a \"\\\" line.\nThe corner at the bottom right of B3 can not follow the rules with a \"\\\" line at C4. So C4 is a \"/\" line.\nNow the regions around C1 can not be filled by the rules.\nSo D1 is not a \"/\" line.\nSo D1 is empty.",
      set: [[3,3]] },
    // 9
    { hint: "Suppose C3 is a \"/\" line. Then:\nThe corner at the bottom right of B2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.\nNow the corner at the bottom right of C2 can not be filled by the rules.\nSo C3 is not a \"/\" line.\nSo C3 is a \"\\\" line.",
      set: [[14,2]] },
    // 10
    { hint: "The regions around C4 can not follow the rules with empty at C4. So C4 is a \"/\" line.",
      set: [[20,1]] },
    // 11
    { hint: "Suppose C1 is a \"\\\" line. Then:\nThe corner at the bottom right of C1 can not follow the rules with empty at C2. So C2 is a \"/\" line.\nNow the regions around C1 can not be filled by the rules.\nSo C1 is not a \"\\\" line.\nSo C1 is empty.",
      set: [[2,3]] },
    // 12
    { hint: "The corner at the bottom right of C1 can not follow the rules with a \"/\" line at C2. So C2 is empty.",
      set: [[8,3]] },
    // 13
    { hint: "Suppose A4 is a \"\\\" line. Then:\nThe regions around A5 can not follow the rules with a \"/\" line at A5. A5 is a \"\\\" line or empty.\nThe corner at the bottom right of A4 can not follow the rules with a \"/\" line at B5. So B5 is a \"\\\" line.\nThe corner at the bottom right of B4 can not follow the rules with a \"/\" line at C5. So C5 is a \"\\\" line.\nThe corner at the bottom right of C4 can not follow the rules with a \"\\\" line at D5. So D5 is a \"/\" line.\nThe corner at the bottom right of D4 can not follow the rules with empty at E5. So E5 is a \"\\\" line.\nThe corner at the bottom right of A5 can not follow the rules with a \"\\\" line at A5. So A5 is empty.\nNow the corner at the bottom right of B5 can not be filled by the rules.\nSo A4 is not a \"\\\" line.\nSo A4 is empty.",
      set: [[18,3]] },
    // 14
    { hint: "Suppose A5 is a \"/\" line. Then:\nThe corner at the bottom right of A4 can not follow the rules with a \"/\" line at B5. So B5 is a \"\\\" line.\nThe corner at the bottom right of B4 can not follow the rules with a \"/\" line at C5. So C5 is a \"\\\" line.\nThe corner at the bottom right of C4 can not follow the rules with a \"\\\" line at D5. So D5 is a \"/\" line.\nThe corner at the bottom right of D4 can not follow the rules with empty at E5. So E5 is a \"\\\" line.\nNow the corner at the bottom right of B5 can not be filled by the rules.\nSo A5 is not a \"/\" line.\nSo A5 is a \"\\\" line.",
      set: [[24,2]] },
    // 15
    { hint: "The corner at the bottom right of A5 can not follow the rules with empty at B5. So B5 is a \"/\" line.",
      set: [[25,1]] },
    // 16
    { hint: "The regions around C5 can not follow the rules with empty at C5. So C5 is a \"\\\" line.",
      set: [[26,2]] },
    // 17
    { hint: "The corner at the bottom right of C5 can not follow the rules with empty at D5. So D5 is a \"/\" line.",
      set: [[27,1]] },
    // 18
    { hint: "The corner at the bottom right of D4 can not follow the rules with a \"/\" line or empty at E5. So E5 is a \"\\\" line.",
      set: [[28,2]] },
    // 19
    { hint: "The corner at the bottom right of E5 can not follow the rules with empty at E6. So E6 is a \"/\" line.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
