// Slash Pack, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NywiTiI6NSwiZyI6Ii4uLi40LjIzNS4uMy4xNC4uLi41Li4yMS4xLi4uLi4uLi4uLi41LjI0MzQyMy41LjEiLCJmIjoiMDAyMDAwMDAwMTIwMDAwMDAwMDAwMDAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The corner at the bottom right of F6 can not follow the rules with a \"/\" line at F7. So F7 is empty.",
      set: [[47,3]] },
    // 2
    { hint: "The regions around D1 can not follow the rules with a \"/\" line at D1. So D1 is empty.",
      set: [[3,3]] },
    // 3
    { hint: "Suppose A1 is a \"\\\" line. Then:\nThe corner at the bottom right of A1 can not follow the rules with empty at B1. So B1 is a \"/\" line.\nNow the regions around A1 can not be filled by the rules.\nSo A1 is not a \"\\\" line.\nSo A1 is empty.",
      set: [[0,3]] },
    // 4
    { hint: "The corner at the bottom right of B1 can not follow the rules with a \"\\\" line at B1. So B1 is empty.",
      set: [[1,3]] },
    // 5
    { hint: "Suppose B3 is a \"/\" line. Then:\nThe corner at the bottom right of A3 can not follow the rules with a \"\\\" line or empty at A4. So A4 is a \"/\" line.\nThe corner at the bottom right of A4 can not follow the rules with a \"\\\" line at B5. B5 is a \"/\" line or empty.\nNow the regions around F1 can not be filled by the rules.\nSo B3 is not a \"/\" line.\nSo B3 is empty.",
      set: [[15,3]] },
    // 6
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"/\" line or empty at C3. So C3 is a \"\\\" line.",
      set: [[16,2]] },
    // 7
    { hint: "The regions around D3 can not follow the rules with a \"/\" line at D3. So D3 is empty.",
      set: [[17,3]] },
    // 8
    { hint: "The corner at the bottom right of D2 can not follow the rules with a \"/\" line or empty at E3. So E3 is a \"\\\" line.",
      set: [[18,2]] },
    // 9
    { hint: "The corner at the bottom right of C3 can not follow the rules with a \"/\" line or empty at D4. So D4 is a \"\\\" line.",
      set: [[24,2]] },
    // 10
    { hint: "The corner at the bottom right of E3 can not follow the rules with a \"/\" line or empty at F4. So F4 is a \"\\\" line.",
      set: [[26,2]] },
    // 11
    { hint: "Suppose F1 is a \"/\" line. Then:\nThe corner at the bottom right of E1 can not follow the rules with empty at F2. So F2 is a \"\\\" line.\nThe corner at the bottom right of F2 can not follow the rules with a \"/\" line or empty at G3. So G3 is a \"\\\" line.\nThe corner at the bottom right of F3 can not follow the rules with a \"\\\" line at G4. G4 is a \"/\" line or empty.\nNow the regions around F1 can not be filled by the rules.\nSo F1 is not a \"/\" line.\nSo F1 is empty.",
      set: [[5,3]] },
    // 12
    { hint: "The corner at the bottom right of F1 can not follow the rules with a \"/\" line at F2. So F2 is empty.",
      set: [[12,3]] },
    // 13
    { hint: "Suppose G3 is a \"/\" line. Then:\nThe corner at the bottom right of F3 can not follow the rules with a \"/\" line or empty at G4. So G4 is a \"\\\" line.\nNow the regions around G3 can not be filled by the rules.\nSo G3 is not a \"/\" line.\nSo G3 is empty.",
      set: [[20,3]] },
    // 14
    { hint: "Suppose A4 is a \"\\\" line. Then:\n(3 steps before)\nThe corner at the bottom right of D4 can not follow the rules with a \"/\" line at E5. So E5 is a \"\\\" line.\nThe corner at the bottom right of E4 can not follow the rules with a \"\\\" line at F5. So F5 is a \"/\" line.\nThe corner at the bottom right of A5 can not follow the rules with a \"/\" line at A6. A6 is a \"\\\" line or empty.\nThe corner at the bottom right of C5 can not follow the rules with a \"\\\" line at D6. So D6 is a \"/\" line.\nThe corner at the bottom right of F5 can not follow the rules with a \"/\" line at G5. G5 is a \"\\\" line or empty.\nThe corner at the bottom right of C6 can not follow the rules with a \"/\" line at D7. So D7 is a \"\\\" line.\nNow the regions around A4 can not be filled by the rules.\nSo A4 is not a \"\\\" line.\nSo A4 is empty.",
      set: [[21,3]] },
    // 15
    { hint: "Suppose B5 is empty. Then:\n(3 steps before)\nThe corner at the bottom right of E4 can not follow the rules with a \"\\\" line at F5. So F5 is a \"/\" line.\nThe corner at the bottom right of A5 can not follow the rules with a \"/\" line at A6. So A6 is a \"\\\" line.\nThe corner at the bottom right of B5 can not follow the rules with empty at B6. So B6 is a \"/\" line.\nThe corner at the bottom right of C5 can not follow the rules with a \"\\\" line at D6. So D6 is a \"/\" line.\nThe corner at the bottom right of F5 can not follow the rules with a \"/\" line at G5. G5 is a \"\\\" line or empty.\nThe corner at the bottom right of C6 can not follow the rules with a \"/\" line at D7. So D7 is a \"\\\" line.\nNow the regions around G4 can not be filled by the rules.\nSo B5 is not empty.\nSo B5 is a \"/\" line.",
      set: [[29,1]] },
    // 16
    { hint: "The corner at the bottom right of B4 can not follow the rules with a \"/\" line or empty at C5. So C5 is a \"\\\" line.",
      set: [[30,2]] },
    // 17
    { hint: "The corner at the bottom right of B6 can not follow the rules with a \"\\\" line at B6. So B6 is empty.",
      set: [[36,3]] },
    // 18
    { hint: "The corner at the bottom right of A5 can not follow the rules with a \"\\\" line or empty at A6. So A6 is a \"/\" line.",
      set: [[35,1]] },
    // 19
    { hint: "Suppose D5 is empty. Then:\nThe corner at the bottom right of D4 can not follow the rules with a \"/\" line at E5. So E5 is a \"\\\" line.\nThe corner at the bottom right of E4 can not follow the rules with a \"\\\" line at F5. So F5 is a \"/\" line.\nThe corner at the bottom right of C5 can not follow the rules with a \"/\" line at D6. So D6 is a \"\\\" line.\nThe corner at the bottom right of F5 can not follow the rules with a \"/\" line at G5. G5 is a \"\\\" line or empty.\nThe corner at the bottom right of C6 can not follow the rules with a \"\\\" line at D7. So D7 is a \"/\" line.\nNow the regions around G4 can not be filled by the rules.\nSo D5 is not empty.\nSo D5 is a \"/\" line.",
      set: [[31,1]] },
    // 20
    { hint: "Suppose E5 is a \"\\\" line. Then:\nThe corner at the bottom right of E4 can not follow the rules with a \"\\\" line at F5. So F5 is a \"/\" line.\nThe corner at the bottom right of D5 can not follow the rules with a \"/\" line at D6. So D6 is a \"\\\" line.\nThe corner at the bottom right of F5 can not follow the rules with a \"/\" line at G5. G5 is a \"\\\" line or empty.\nThe corner at the bottom right of C6 can not follow the rules with a \"\\\" line at D7. So D7 is a \"/\" line.\nNow the regions around G4 can not be filled by the rules.\nSo E5 is not a \"\\\" line.\nSo E5 is a \"/\" line.",
      set: [[32,1]] },
    // 21
    { hint: "The corner at the bottom right of E4 can not follow the rules with a \"/\" line or empty at F5. So F5 is a \"\\\" line.",
      set: [[33,2]] },
    // 22
    { hint: "The corner at the bottom right of D5 can not follow the rules with a \"\\\" line or empty at D6. So D6 is a \"/\" line.",
      set: [[38,1]] },
    // 23
    { hint: "The corner at the bottom right of F5 can not follow the rules with a \"\\\" line or empty at G5. So G5 is a \"/\" line.",
      set: [[34,1]] },
    // 24
    { hint: "The corner at the bottom right of F4 can not follow the rules with empty at G4. So G4 is a \"/\" line.",
      set: [[27,1]] },
    // 25
    { hint: "The corner at the bottom right of C6 can not follow the rules with a \"/\" line or empty at D7. So D7 is a \"\\\" line.",
      set: [[45,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
