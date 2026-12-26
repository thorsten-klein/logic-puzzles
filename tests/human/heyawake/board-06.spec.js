// Heyawake, board 06 (size 7, Special rule: each room is shaded point symmetric), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDAwMDEwMTAxMDIwMjAwMDAwMTAxMDEwMjAyMDMwMzAzMDQwNDAyMDIwMzAzMDMwNTA1MDUwNTAzMDMwMzA1MDUwNTA1MDMwMzAzMDUwNTA1MDUwNjA3MDgwNTA1MDUwNSIsIm4iOiItMSwtMSwtMSwtMSwtMSw0LC0xLC0xLDEiLCJ5IjoxfX0',
  steps: [
    // 1
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[44,1]] },
    // 2
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[45,2]] },
    // 5
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[3,2],[10,2]] },
    // 6
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[12,2],[13,2]] },
    // 7
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[14,2]] },
    // 8
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[22,2],[29,2]] },
    // 9
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[17,2],[18,2]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[24,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[23,2]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[25,2]] },
    // 13
    { hint: "Shaded cells may not touch by a side.",
      set: [[31,2]] },
    // 14
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[11,1]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[4,2]] },
    // 16
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[2,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 19
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[7,2]] },
    // 20
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[28,2]] },
    // 21
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[48,1]] },
    // 22
    { hint: "Shaded cells may not touch by a side.",
      set: [[41,2]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[47,2]] },
    // 24
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[27,2]] },
    // 25
    { hint: "Suppose A1 is a shaded cell.\nThen B2 is a shaded cell, since the shading of a room is point symmetric. This cell mirrors a cell through the room centre.\nNow B1 and D1 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 26
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[8,2]] },
    // 27
    { hint: "Suppose B3 is a white cell.\nThen B6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at B3 and B6: The shading of a room is point symmetric. This cell mirrors a cell through the room centre. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 29
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[19,1]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 31
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 32
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[5,2]] },
    // 33
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[6,1]] },
    // 34
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[36,1]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[35,2]] },
    // 36
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[46,2]] },
    // 37
    { hint: "Suppose A7 is a shaded cell.\nNow A1 and B7 can no longer connect. So A7 is a white cell.",
      set: [[42,2]] },
    // 38
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[21,1]] },
    // 39
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[30,1]] },
    // 40
    { hint: "Suppose D6 is a shaded cell.\nNow A1 and C6 can no longer connect. So D6 is a white cell.",
      set: [[38,2]] },
    // 41
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[34,2]] },
    // 42
    { hint: "Suppose E5 is a shaded cell.\nThen F6 is a shaded cell, since the shading of a room is point symmetric. This cell mirrors a cell through the room centre.\nNow A1 and D5 can no longer connect. So E5 is a white cell.",
      set: [[32,2]] },
    // 43
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[40,2]] },
    // 44
    { hint: "This room needs 4 shaded cells, and only these cells are left.",
      set: [[33,1],[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
