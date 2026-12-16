// Stitches, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjgsImciOiIwNjA2MDYwNjA1MDUwODA4MDkwNjA2MDYwNTA4MDgwODA5MDkwODA4MDgwODA4MDQwMTA5MGMwODAzMDMwODA0MDEwYzBjMGMwYzBjMGIwMDAxMDEwMTAyMGMwYjBiMDAwYTAxMDIwMjBjMDcwYjAwMGEwMTAyMGMwYzA3MDcwMCIsInIiOiItMSw1LC0xLC0xLC0xLC0xLDMsLTEiLCJjIjoiLTEsNiwtMSw4LDUsLTEsLTEsNSJ9fQ',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[13,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[28,1]] },
    // 3
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[29,1]] },
    // 4
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[56,1]] },
    // 5
    { hint: "A cell holds at most one stitch end.",
      set: [[5,2]] },
    // 6
    { hint: "A cell holds at most one stitch end.",
      set: [[6,2],[14,2]] },
    // 7
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[8,1]] },
    // 8
    { hint: "A cell holds at most one stitch end.",
      set: [[7,2]] },
    // 9
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
    // 10
    { hint: "A cell holds at most one stitch end.",
      set: [[25,2],[27,2]] },
    // 11
    { hint: "A cell holds at most one stitch end.",
      set: [[34,2],[36,2]] },
    // 12
    { hint: "A cell holds at most one stitch end.",
      set: [[51,2]] },
    // 13
    { hint: "Suppose H2–H3 is a stitch.\nThen G3–H3 is a cross, since these two rooms already have their stitch.\nThen G6–H6 and G7–H7 are crosses, since column 8 needs 5 stitch ends.\nNow a rule is broken at G5–H5, G6–H6 and G7–H7: These two rooms already have their stitch.\nThat is not possible, so H2–H3 must be a cross.",
      set: [[11,2]] },
    // 14
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose F1–G1 is a stitch.\nThen F1–F2, E2–F2 and E2–E3 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at A1–A2, F1–F2, A2–B2, B2–B3, C2–C3, D2–E2, D2–D3, E2–F2, E2–E3 and H2–H3: Row 2 needs 5 stitch ends.\nThat is not possible, so F1–G1 must be a cross.",
      set: [[2,2]] },
    // 16
    { hint: "Suppose A3–A4 is a cross.\nThen A4–B4 is a stitch, since these two rooms need one stitch, and only this place is left.\nThen B4–C4 and B4–B5 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at B4–C4 and B4–B5: These two rooms already have their stitch.\nThat is not possible, so A3–A4 must be a stitch.",
      set: [[12,1]] },
    // 17
    { hint: "These two rooms already have their stitch.",
      set: [[18,2]] },
    // 18
    { hint: "Suppose A1–A2 is a stitch.\nThen A2–B2 is a cross, since these two rooms already have their stitch.\nThen E2–F2 is a stitch, since row 2 needs 5 stitch ends.\nThen F1–F2 and E2–E3 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at A1–A2, F1–F2, A2–B2, B2–B3, C2–C3, D2–E2, D2–D3, E2–F2, E2–E3 and H2–H3: Row 2 needs 5 stitch ends.\nThat is not possible, so A1–A2 must be a cross.",
      set: [[0,2]] },
    // 19
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[4,1]] },
    // 20
    { hint: "Suppose F1–F2 is a stitch.\nThen E2–F2 and E2–E3 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at A1–A2, F1–F2, A2–B2, B2–B3, C2–C3, D2–E2, D2–D3, E2–F2, E2–E3 and H2–H3: Row 2 needs 5 stitch ends.\nThat is not possible, so F1–F2 must be a cross.",
      set: [[3,2]] },
    // 21
    { hint: "Row 2 needs 5 stitch ends.",
      set: [[9,1]] },
    // 22
    { hint: "These two rooms already have their stitch.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose F6–F7 is a stitch.\nThen F7–G7 is a cross, since these two rooms already have their stitch.\nThen F5–F6, E6–F6 and E7–F7 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at F5–G5, F5–F6 and E6–F6: These two rooms already have their stitch.\nThat is not possible, so F6–F7 must be a cross.",
      set: [[42,2]] },
    // 24
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[49,1]] },
    // 25
    { hint: "A cell holds at most one stitch end.",
      set: [[48,2]] },
    // 26
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[55,1]] },
    // 27
    { hint: "A cell holds at most one stitch end.",
      set: [[50,2]] },
    // 28
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[43,1]] },
    // 29
    { hint: "Row 7 needs 3 stitch ends.",
      set: [[44,2],[45,2],[46,2]] },
    // 30
    { hint: "Suppose D4–E4 is a stitch.\nThen E3–E4 and F3–F4 are crosses, since these two rooms already have their stitch.\nThen C4–D4, D4–D5 and E4–E5 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at C3–C4, C4–D4 and D4–D5: These two rooms already have their stitch.\nThat is not possible, so D4–E4 must be a cross.",
      set: [[22,2]] },
    // 31
    { hint: "Suppose D5–D6 is a stitch.\nThen D6–E6, D7–D8 and C8–D8 are crosses, since these two rooms already have their stitch.\nThen D4–D5 and C6–D6 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at D1–E1, D2–E2, D2–D3, C4–D4, D4–E4, D4–D5, D5–D6, C6–D6, D6–E6, D7–E7, D7–D8 and C8–D8: Column 4 needs 8 stitch ends.\nThat is not possible, so D5–D6 must be a cross.",
      set: [[33,2]] },
    // 32
    { hint: "Suppose D6–E6 is a stitch.\nThen D7–D8 and C8–D8 are crosses, since these two rooms already have their stitch.\nThen C6–D6 and E6–F6 are crosses, since a cell holds at most one stitch end.\nNow a rule is broken at D1–E1, D2–E2, D2–D3, C4–D4, D4–E4, D4–D5, D5–D6, C6–D6, D6–E6, D7–E7, D7–D8 and C8–D8: Column 4 needs 8 stitch ends.\nThat is not possible, so D6–E6 must be a cross.",
      set: [[40,2]] },
    // 33
    { hint: "Suppose E3–E4 is a stitch.\nThen F3–F4 is a cross, since these two rooms already have their stitch.\nThen E4–E5 is a cross, since a cell holds at most one stitch end.\nThen E6–F6 is a cross, since column 5 needs 5 stitch ends.\nThen F4–F5 and F5–F6 are stitches, since these two rooms need one stitch, and only this place is left.\nNow a rule is broken at F4–F5, F5–G5 and F5–F6: A cell holds at most one stitch end.\nThat is not possible, so E3–E4 must be a cross.",
      set: [[15,2]] },
    // 34
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[16,1]] },
    // 35
    { hint: "A cell holds at most one stitch end.",
      set: [[26,2]] },
    // 36
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[24,1]] },
    // 37
    { hint: "Column 5 needs 5 stitch ends.",
      set: [[41,2]] },
    // 38
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[35,1]] },
    // 39
    { hint: "Suppose C6–C7 is a stitch.\nThen C6–D6 and B8–C8 are crosses, since these two rooms already have their stitch.\nThen C5–C6 is a cross, since a cell holds at most one stitch end.\nThen D4–D5 and D7–D8 are stitches, since column 4 needs 8 stitch ends.\nNow a rule is broken at A6–A7, C6–C7, F6–F7, A7–B7, B7–C7, D7–E7, D7–D8, E7–F7, F7–G7, G7–H7 and G7–G8: Row 7 needs 3 stitch ends.\nThat is not possible, so C6–C7 must be a cross.",
      set: [[39,2]] },
    // 40
    { hint: "Suppose D7–D8 is a cross.\nThen C8–D8 is a stitch, since these two rooms need one stitch, and only this place is left.\nThen B8–C8 is a cross, since a cell holds at most one stitch end.\nThen C4–D4, D4–D5 and C6–D6 are stitches, since column 4 needs 8 stitch ends.\nThen A6–A7 is a stitch, since row 7 needs 3 stitch ends.\nNow a rule is broken at C3–C4, C4–D4 and D4–D5: These two rooms already have their stitch.\nThat is not possible, so D7–D8 must be a stitch.",
      set: [[47,1]] },
    // 41
    { hint: "These two rooms already have their stitch.",
      set: [[54,2]] },
    // 42
    { hint: "Column 4 needs 8 stitch ends.",
      set: [[23,1]] },
    // 43
    { hint: "These two rooms already have their stitch.",
      set: [[21,2]] },
    // 44
    { hint: "Column 4 needs 8 stitch ends.",
      set: [[38,1]] },
    // 45
    { hint: "These two rooms already have their stitch.",
      set: [[53,2]] },
    // 46
    { hint: "A cell holds at most one stitch end.",
      set: [[32,2]] },
    // 47
    { hint: "Row 7 needs 3 stitch ends.",
      set: [[37,2]] },
    // 48
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[52,1]] },
    // 49
    { hint: "Suppose A5–B5 is a stitch.\nThen B5–B6 is a cross, since these two rooms already have their stitch.\nThen B4–B5 is a cross, since a cell holds at most one stitch end.\nNow a rule is broken at A2–B2, B2–B3, B3–C3, A4–B4, B4–C4, B4–B5, A5–B5, B5–B6, A7–B7, B7–C7, A8–B8 and B8–C8: Column 2 needs 6 stitch ends.\nThat is not possible, so A5–B5 must be a cross.",
      set: [[30,2]] },
    // 50
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[31,1]] },
    // 51
    { hint: "A cell holds at most one stitch end.",
      set: [[20,2]] },
    // 52
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
