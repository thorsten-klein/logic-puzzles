// Stitches, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjcsImciOiIwMjAyMDIwNjA2MDUwNTAzMDMwMjA1MDUwNTA1MDMwMzA1MDUwODA1MDUwMzA0MDQwNDA4MDgwODA0MDQwNDA0MDQwMTA4MDkwNDA0MDQwMTAxMDEwOTAwMDAwNDAxMDEwNyIsInIiOiI1LC0xLC0xLC0xLDQsMywtMSIsImMiOiItMSwzLC0xLC0xLDYsLTEsMyJ9fQ',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[2,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[10,1]] },
    // 3
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[33,1]] },
    // 4
    { hint: "A cell holds at most one stitch end.",
      set: [[3,2]] },
    // 5
    { hint: "A cell holds at most one stitch end.",
      set: [[11,2]] },
    // 6
    { hint: "A cell holds at most one stitch end.",
      set: [[8,2],[12,2]] },
    // 7
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[7,1]] },
    // 8
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[14,1]] },
    // 9
    { hint: "A cell holds at most one stitch end.",
      set: [[6,2]] },
    // 10
    { hint: "A cell holds at most one stitch end.",
      set: [[13,2]] },
    // 11
    { hint: "A cell holds at most one stitch end.",
      set: [[20,2]] },
    // 12
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[21,1]] },
    // 13
    { hint: "A cell holds at most one stitch end.",
      set: [[24,2],[25,2]] },
    // 14
    { hint: "A cell holds at most one stitch end.",
      set: [[29,2]] },
    // 15
    { hint: "Column 2 needs 3 stitch ends.",
      set: [[1,2]] },
    // 16
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[0,1]] },
    // 17
    { hint: "Row 1 needs 5 stitch ends.",
      set: [[4,1]] },
    // 18
    { hint: "These two rooms already have their stitch.",
      set: [[5,2]] },
    // 19
    { hint: "Suppose G3–G4 is a stitch.\nThen E2–E3, E3–F3 and F3–F4 are crosss, since these two rooms already have their stitch.\nNow a rule is broken at E1–F1, E1–E2, E2–E3, D3–E3, E3–F3, D4–E4, E4–E5, E5–F5, E5–E6, D6–E6 and D7–E7: Column 5 needs 6 stitch ends.\nThat is not possible, so G3–G4 must be a cross.",
      set: [[17,2]] },
    // 20
    { hint: "Suppose F3–F4 is a stitch.\nThen E2–E3 and E3–F3 are crosss, since these two rooms already have their stitch.\nThen F4–F5 is a cross, since a cell holds at most one stitch end.\nNow a rule is broken at E1–F1, E1–E2, E2–E3, D3–E3, E3–F3, D4–E4, E4–E5, E5–F5, E5–E6, D6–E6 and D7–E7: Column 5 needs 6 stitch ends.\nThat is not possible, so F3–F4 must be a cross.",
      set: [[16,2]] },
    // 21
    { hint: "Suppose E2–E3 is a cross.\nThen E3–F3 is a stitch, since these two rooms need one stitch, and only this place is left.\nThen D6–E6 and D7–E7 are stitchs, since column 5 needs 6 stitch ends.\nThen A6–B6 is a cross, since row 6 needs 3 stitch ends.\nThen A5–A6 is a stitch, since these two rooms need one stitch, and only this place is left.\nNow a rule is broken at E5–F5, E5–E6, D6–E6 and D7–E7: These two rooms already have their stitch.\nThat is not possible, so E2–E3 must be a stitch.",
      set: [[9,1]] },
    // 22
    { hint: "These two rooms already have their stitch.",
      set: [[15,2]] },
    // 23
    { hint: "Suppose F4–F5 is a stitch.\nThen F5–G5 and G5–G6 are crosss, since these two rooms already have their stitch.\nThen A4–A5 and A5–A6 are stitchs, since row 5 needs 4 stitch ends.\nThen G6–G7 and F7–G7 are stitchs, since column 7 needs 3 stitch ends.\nThen A4–B4 and A6–B6 are crosss, since these two rooms already have their stitch.\nNow a rule is broken at G6–G7 and F7–G7: These two rooms already have their stitch.\nThat is not possible, so F4–F5 must be a cross.",
      set: [[22,2]] },
    // 24
    { hint: "Suppose F5–G5 is a cross.\nThen G5–G6 is a stitch, since these two rooms need one stitch, and only this place is left.\nThen G6–G7 is a cross, since a cell holds at most one stitch end.\nThen A4–A5 and A5–A6 are stitchs, since row 5 needs 4 stitch ends.\nThen A6–B6 and D6–E6 are crosss, since row 6 needs 3 stitch ends.\nThen F7–G7 is a stitch, since column 7 needs 3 stitch ends.\nThen A4–B4 is a cross, since these two rooms already have their stitch.\nThen D7–E7 is a stitch, since these two rooms need one stitch, and only this place is left.\nNow a rule is broken at A4–A5 and A5–A6: A cell holds at most one stitch end.\nThat is not possible, so F5–G5 must be a stitch.",
      set: [[26,1]] },
    // 25
    { hint: "These two rooms already have their stitch.",
      set: [[27,2]] },
    // 26
    { hint: "Column 7 needs 3 stitch ends.",
      set: [[32,1]] },
    // 27
    { hint: "These two rooms already have their stitch.",
      set: [[36,2]] },
    // 28
    { hint: "Suppose D6–E6 is a stitch.\nThen D7–E7 is a cross, since these two rooms already have their stitch.\nThen A5–A6, A6–B6 and C6–C7 are crosss, since row 6 needs 3 stitch ends.\nNow a rule is broken at A5–A6 and A6–B6: These two rooms already have their stitch.\nThat is not possible, so D6–E6 must be a cross.",
      set: [[31,2]] },
    // 29
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[35,1]] },
    // 30
    { hint: "A cell holds at most one stitch end.",
      set: [[34,2]] },
    // 31
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[30,1]] },
    // 32
    { hint: "Row 6 needs 3 stitch ends.",
      set: [[28,2]] },
    // 33
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[23,1]] },
    // 34
    { hint: "A cell holds at most one stitch end.",
      set: [[19,2]] },
    // 35
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
