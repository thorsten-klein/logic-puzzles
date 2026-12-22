// Slash Pack, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NywiTiI6NSwiZyI6IjEuMi4uNTMuMy4uLi4xLjU0Li4uNC4uLi4uLjIuLi4xLi4uMzIuLjMxNTQ1Li4uMjQiLCJmIjoiMDAwMDAwMDAwMDAwMDAwMDAwMzAwMTAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The regions around E5 can not follow the rules with a \"\\\" line or empty at E5. So E5 is a \"/\" line.",
      set: [[32,1]] },
    // 2
    { hint: "The corner at the bottom right of D5 can not follow the rules with a \"\\\" line or empty at D6. So D6 is a \"/\" line.",
      set: [[38,1]] },
    // 3
    { hint: "The corner at the bottom right of E6 can not follow the rules with a \"/\" line at E7. So E7 is empty.",
      set: [[46,3]] },
    // 4
    { hint: "The corner at the bottom right of A3 can not follow the rules with a \"/\" line or empty at B4. So B4 is a \"\\\" line.",
      set: [[22,2]] },
    // 5
    { hint: "Suppose F2 is a \"\\\" line. Then:\nThe corner at the bottom right of F2 can not follow the rules with a \"\\\" line at F3. So F3 is a \"/\" line.\nThe corner at the bottom right of E3 can not follow the rules with a \"/\" line at F4. So F4 is a \"\\\" line.\nThe corner at the bottom right of E4 can not follow the rules with empty at F5. So F5 is a \"\\\" line.\nThe corner at the bottom right of F4 can not follow the rules with a \"/\" line at G5. So G5 is a \"\\\" line.\nNow the corner at the bottom right of F5 can not be filled by the rules.\nSo F2 is not a \"\\\" line.\nSo F2 is empty.",
      set: [[12,3]] },
    // 6
    { hint: "The regions around E2 can not follow the rules with a \"/\" line or empty at E2. So E2 is a \"\\\" line.",
      set: [[11,2]] },
    // 7
    { hint: "The corner at the bottom right of E2 can not follow the rules with a \"/\" line or empty at F3. So F3 is a \"\\\" line.",
      set: [[19,2]] },
    // 8
    { hint: "The corner at the bottom right of F3 can not follow the rules with empty at F4. So F4 is a \"/\" line.",
      set: [[26,1]] },
    // 9
    { hint: "The regions around F5 can not follow the rules with empty at F5. So F5 is a \"\\\" line.",
      set: [[33,2]] },
    // 10
    { hint: "The corner at the bottom right of F5 can not follow the rules with empty at G5. So G5 is a \"/\" line.",
      set: [[34,1]] },
    // 11
    { hint: "Suppose A3 is a \"/\" line. Then:\nThe corner at the bottom right of A2 can not follow the rules with a \"/\" line or empty at A2. So A2 is a \"\\\" line.\nNow the regions around B1 can not be filled by the rules.\nSo A3 is not a \"/\" line.\nSo A3 is empty.",
      set: [[14,3]] },
    // 12
    { hint: "Suppose A2 is a \"/\" line. Then:\nThe corner at the bottom right of A1 can not follow the rules with a \"\\\" line or empty at B1. So B1 is a \"/\" line.\nThe corner at the bottom right of B1 can not follow the rules with a \"\\\" line at C2. So C2 is empty.\nNow the regions around B1 can not be filled by the rules.\nSo A2 is not a \"/\" line.\nSo A2 is empty.",
      set: [[7,3]] },
    // 13
    { hint: "Suppose D3 is a \"\\\" line. Then:\nThe corner at the bottom right of D2 can not follow the rules with a \"\\\" line at D2. D2 is a \"/\" line or empty.\nThe corner at the bottom right of C3 can not follow the rules with a \"/\" line at C4. So C4 is empty.\nThe corner at the bottom right of D3 can not follow the rules with empty at D4. So D4 is a \"/\" line.\nThe corner at the bottom right of C4 can not follow the rules with a \"\\\" line or empty at C5. So C5 is a \"/\" line.\nThe corner at the bottom right of C5 can not follow the rules with a \"/\" line at C6. C6 is a \"\\\" line or empty.\nThe corner at the bottom right of B6 can not follow the rules with a \"\\\" line at C7. So C7 is empty.\nNow the regions around B5 can not be filled by the rules.\nSo D3 is not a \"\\\" line.\nThe corner at the bottom right of D2 can not follow the rules with a \"/\" line or empty at D2. So D2 is a \"\\\" line.",
      set: [[10,2]] },
    // 14
    { hint: "The corner at the bottom right of D2 can not follow the rules with a \"\\\" line or empty at D3. So D3 is a \"/\" line.",
      set: [[17,1]] },
    // 15
    { hint: "The corner at the bottom right of C2 can not follow the rules with a \"\\\" line at C2. So C2 is empty.",
      set: [[9,3]] },
    // 16
    { hint: "The corner at the bottom right of B1 can not follow the rules with a \"\\\" line at B1. So B1 is empty.",
      set: [[1,3]] },
    // 17
    { hint: "The corner at the bottom right of C1 can not follow the rules with a \"\\\" line or empty at D1. So D1 is a \"/\" line.",
      set: [[3,1]] },
    // 18
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"\\\" line or empty at E1. So E1 is a \"/\" line.",
      set: [[4,1]] },
    // 19
    { hint: "The corner at the bottom right of D4 can not follow the rules with a \"\\\" line at D4. So D4 is empty.",
      set: [[24,3]] },
    // 20
    { hint: "The corner at the bottom right of C3 can not follow the rules with empty at C4. So C4 is a \"/\" line.",
      set: [[23,1]] },
    // 21
    { hint: "Suppose C5 is a \"\\\" line. Then:\nThe corner at the bottom right of C5 can not follow the rules with a \"\\\" line or empty at C6. So C6 is a \"/\" line.\nThe corner at the bottom right of B6 can not follow the rules with empty at C7. So C7 is a \"\\\" line.\nNow the regions around A5 can not be filled by the rules.\nSo C5 is not a \"\\\" line.\nSo C5 is empty.",
      set: [[30,3]] },
    // 22
    { hint: "The regions around C7 can not follow the rules with a \"/\" line at C7. So C7 is empty.",
      set: [[44,3]] },
    // 23
    { hint: "Suppose C6 is a \"\\\" line. Then:\nThe corner at the bottom right of B5 can not follow the rules with a \"/\" line or empty at B5. So B5 is a \"\\\" line.\nNow the regions around A5 can not be filled by the rules.\nSo C6 is not a \"\\\" line.\nSo C6 is empty.",
      set: [[37,3]] },
    // 24
    { hint: "Suppose A5 is a \"\\\" line. Then:\nThe corner at the bottom right of A5 can not follow the rules with empty at B5. So B5 is a \"/\" line.\nNow the regions around A5 can not be filled by the rules.\nSo A5 is not a \"\\\" line.\nSo A5 is empty.",
      set: [[28,3]] },
    // 25
    { hint: "The corner at the bottom right of A5 can not follow the rules with a \"/\" line at B5. So B5 is empty.",
      set: [[29,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
