// Stitches, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjYsImciOiIwMzAzMDAwMDAwMDUwMzAzMDMwMzAwMDAwMzA2MDYwNjA2MDYwNjA2MDYwMjAyMDIwNjA2MDYwMjA0MDQwNjA2MDYwNDA0MDEiLCJyIjoiMywtMSwzLC0xLDIsLTEiLCJjIjoiMSwtMSwtMSwzLC0xLDQifX0',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[23,1]] },
    // 2
    { hint: "A cell holds at most one stitch end.",
      set: [[21,2]] },
    // 3
    { hint: "Column 1 needs 1 stitch ends.",
      set: [[12,2]] },
    // 4
    { hint: "Column 1 needs 1 stitch ends.",
      set: [[11,1]] },
    // 5
    { hint: "These two rooms already have their stitch.",
      set: [[5,2],[6,2],[8,2]] },
    // 6
    { hint: "Suppose F4–F5 is a stitch.\nThen E4–E5 and D5–E5 are crosses, since these two rooms already have their stitch.\nThen F3–F4 and F5–F6 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at E4–E5, F4–F5, C5–D5, D5–E5, D5–D6 and F5–F6: Row 5 needs 2 stitch ends.\nThat is not possible, so F4–F5 must be a cross.",
      set: [[18,2]] },
    // 7
    { hint: "Suppose F3–F4 is a stitch.\nThen D3–D4, E3–E4, C4–D4 and C5–D5 are crosses, since these two rooms already have their stitch.\nThen F2–F3 is a cross, since a cell holds at most one stitch end.\nThen E2–E3 is a cross, since row 3 needs 3 stitch ends.\nNow a rule is broken at E2–E3 and F2–F3: These two rooms already have their stitch.\nThat is not possible, so F3–F4 must be a cross.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose E3–E4 is a stitch.\nThen D3–D4, C4–D4 and C5–D5 are crosses, since these two rooms already have their stitch.\nThen E2–E3 and E4–E5 are crosses, since a cell holds at most one stitch end.\nThen F2–F3 is a cross, since row 3 needs 3 stitch ends.\nThen D5–E5 is a stitch, since row 5 needs 2 stitch ends.\nNow a rule is broken at E2–E3 and F2–F3: These two rooms already have their stitch.\nThat is not possible, so E3–E4 must be a cross.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose C5–D5 is a stitch.\nThen D3–D4 and C4–D4 are crosses, since these two rooms already have their stitch.\nThen D5–E5 is a cross, since a cell holds at most one stitch end.\nThen D1–D2 is a cross, since column 4 needs 3 stitch ends.\nThen E4–E5 and F5–F6 are crosses, since row 5 needs 2 stitch ends.\nNow a rule is broken at E4–E5, F4–F5, D5–E5 and D5–D6: These two rooms already have their stitch.\nThat is not possible, so C5–D5 must be a cross.",
      set: [[19,2]] },
    // 10
    { hint: "Suppose D3–D4 is a stitch.\nThen C4–D4 is a cross, since these two rooms already have their stitch.\nThen E2–E3 and F2–F3 are crosses, since row 3 needs 3 stitch ends.\nThen D1–D2, D2–E2 and D5–E5 are crosses, since column 4 needs 3 stitch ends.\nThen E4–E5 and F5–F6 are stitches, since row 5 needs 2 stitch ends.\nNow a rule is broken at E2–E3 and F2–F3: These two rooms already have their stitch.\nThat is not possible, so D3–D4 must be a cross.",
      set: [[13,2]] },
    // 11
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[16,1]] },
    // 12
    { hint: "Column 4 needs 3 stitch ends.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose E2–E3 is a stitch.\nThen F2–F3 is a cross, since these two rooms already have their stitch.\nThen D2–E2 is a cross, since a cell holds at most one stitch end.\nThen D5–E5 is a stitch, since column 4 needs 3 stitch ends.\nThen E4–E5 and F5–F6 are crosses, since row 5 needs 2 stitch ends.\nThen E1–F1, F1–F2 and E6–F6 are stitches, since column 6 needs 4 stitch ends.\nNow a rule is broken at E1–F1 and F1–F2: These two rooms already have their stitch.\nThat is not possible, so E2–E3 must be a cross.",
      set: [[9,2]] },
    // 14
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[10,1]] },
    // 15
    { hint: "A cell holds at most one stitch end.",
      set: [[4,2]] },
    // 16
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[3,1]] },
    // 17
    { hint: "Row 1 needs 3 stitch ends.",
      set: [[0,2]] },
    // 18
    { hint: "Row 1 needs 3 stitch ends.",
      set: [[1,1]] },
    // 19
    { hint: "These two rooms already have their stitch.",
      set: [[7,2]] },
    // 20
    { hint: "Column 4 needs 3 stitch ends.",
      set: [[20,1]] },
    // 21
    { hint: "These two rooms already have their stitch.",
      set: [[17,2]] },
    // 22
    { hint: "Row 5 needs 2 stitch ends.",
      set: [[22,2]] },
    // 23
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
