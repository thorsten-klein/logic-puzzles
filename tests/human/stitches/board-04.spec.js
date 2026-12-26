// Stitches, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjcsImciOiIwNDA5MDkwOTAyMDIwMjA5MDkwOTAzMDIwMjAyMDkwOTA5MDMwMzAyMDIwODA4MDgwMzAzMDcwNzA4MDgwMzAzMDMwNzA3MDYwNjA2MDMwMzAzMDMwNjAxMDEwMDAwMDMwNSIsInIiOiIzLDMsLTEsNSwyLC0xLC0xIiwiYyI6IjQsLTEsLTEsLTEsNSwzLC0xIn19',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[2,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[31,1]] },
    // 3
    { hint: "A cell holds at most one stitch end.",
      set: [[3,2]] },
    // 4
    { hint: "A cell holds at most one stitch end.",
      set: [[26,2]] },
    // 5
    { hint: "A cell holds at most one stitch end.",
      set: [[27,2]] },
    // 6
    { hint: "Row 1 needs 3 stitch ends.",
      set: [[0,2]] },
    // 7
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
    // 8
    { hint: "Suppose E2–E3 is a stitch.\nThen D2–E2 and E3–F3 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at A1–A2, D1–D2, C2–D2, D2–E2 and E2–E3: Row 2 needs 3 stitch ends. So E2–E3 is a cross.",
      set: [[6,2]] },
    // 9
    { hint: "Suppose B5–C5 is a stitch.\nThen C4–C5, A5–A6, B5–B6, C5–C6, E5–F5, F5–F6 and G5–G6 are crosses, since row 5 needs 2 stitch ends.\nNow a rule is broken at A5–A6 and B5–B6: These two rooms need one stitch, and only this place is left. So B5–C5 is a cross.",
      set: [[18,2]] },
    // 10
    { hint: "Suppose C3–C4 is a stitch.\nThen C4–D4 and C4–C5 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at C4–D4, C4–C5 and B5–C5: These two rooms need one stitch, and only this place is left. So C3–C4 is a cross.",
      set: [[10,2]] },
    // 11
    { hint: "Suppose E5–F5 is a stitch.\nThen C4–C5, A5–A6, B5–B6, C5–C6, F5–F6 and G5–G6 are crosses, since row 5 needs 2 stitch ends.\nNow a rule is broken at A5–A6 and B5–B6: These two rooms need one stitch, and only this place is left. So E5–F5 is a cross.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose E6–E7 is a cross.\nThen D2–E2, E3–F3, E4–F4 and E7–F7 are stitches, since column 5 needs 5 stitch ends.\nNow a rule is broken at D2–E2 and E3–F3: These two rooms already have their stitch. So E6–E7 is a stitch.",
      set: [[28,1]] },
    // 13
    { hint: "These two rooms already have their stitch.",
      set: [[32,2]] },
    // 14
    { hint: "Suppose E4–F4 is a cross.\nThen D2–E2 and E3–F3 are stitches, since column 5 needs 5 stitch ends.\nNow a rule is broken at D2–E2 and E3–F3: These two rooms already have their stitch. So E4–F4 is a stitch.",
      set: [[16,1]] },
    // 15
    { hint: "These two rooms already have their stitch.",
      set: [[22,2],[23,2]] },
    // 16
    { hint: "A cell holds at most one stitch end.",
      set: [[12,2]] },
    // 17
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[13,1]] },
    // 18
    { hint: "Column 6 needs 3 stitch ends.",
      set: [[11,1],[33,1]] },
    // 19
    { hint: "These two rooms already have their stitch.",
      set: [[5,2]] },
    // 20
    { hint: "These two rooms already have their stitch.",
      set: [[29,2]] },
    // 21
    { hint: "Row 2 needs 3 stitch ends.",
      set: [[4,1]] },
    // 22
    { hint: "These two rooms already have their stitch.",
      set: [[9,2]] },
    // 23
    { hint: "Suppose C4–D4 is a stitch.\nThen A3–A4, B3–B4 and C4–C5 are crosses, since row 4 needs 5 stitch ends.\nNow a rule is broken at A3–A4, B3–B4 and C3–C4: These two rooms need one stitch, and only this place is left. So C4–D4 is a cross.",
      set: [[14,2]] },
    // 24
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[15,1]] },
    // 25
    { hint: "A cell holds at most one stitch end.",
      set: [[20,2]] },
    // 26
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[25,1]] },
    // 27
    { hint: "Suppose A7–B7 is a stitch.\nThen A3–A4 and A5–A6 are crosses, since column 1 needs 4 stitch ends.\nNow a rule is broken at A1–B1, A1–A2, A3–A4, A5–A6 and A7–B7: Column 1 needs 4 stitch ends. So A7–B7 is a cross.",
      set: [[30,2]] },
    // 28
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[24,1]] },
    // 29
    { hint: "A cell holds at most one stitch end.",
      set: [[19,2]] },
    // 30
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[17,1]] },
    // 31
    { hint: "Column 1 needs 4 stitch ends.",
      set: [[7,2]] },
    // 32
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
