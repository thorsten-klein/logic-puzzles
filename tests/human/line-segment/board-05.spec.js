// Line Segment, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo4LCJnIjoiMzAwMDAwMDEyMDAwMDAwMDAwMDAwMDMwMDAwMjAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAyMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only one segment can cover A1: A1–C3, diagonal (\\).\nSo every segment that can still cover A1 runs diagonal (\\).",
      set: [[0,3]] },
    // 2
    { hint: "Every segment that can still cover H1 runs across.",
      set: [[7,1]] },
    // 3
    { hint: "Every segment that can still cover A2 runs down.",
      set: [[8,2]] },
    // 4
    { hint: "Only one segment can cover A1: A1–C3, diagonal (\\).\nSo every segment that can still cover B2 runs diagonal (\\).",
      set: [[9,3]] },
    // 5
    { hint: "Only one segment can cover A1: A1–C3, diagonal (\\).\nSo every segment that can still cover C3 runs diagonal (\\).",
      set: [[18,3]] },
    // 6
    { hint: "Every segment that can still cover D4 runs down.",
      set: [[27,2]] },
    // 7
    { hint: "Every segment that can still cover E6 runs down.",
      set: [[44,2]] },
    // 8
    { hint: "Every segment that can still cover A8 runs down.",
      set: [[56,2]] },
    // 9
    { hint: "(3 steps before)\nSuppose E1–G1 is one segment, across. Then:\nNow no segment can cover H1.\nSo it is not.\nSuppose E1–E4 is one segment, down. Then:\nOnly one segment can cover C1: B1–D1, across.\nOnly one segment can cover G1: F1–H1, across.\nOnly one segment can cover C2: C2–A4, diagonal (/).\nOnly one segment can cover G2: F2–H2, across.\nNow no segment can cover A2.\nSo it is not.\nSuppose E1–H4 is one segment, diagonal (\\). Then:\nOnly one segment can cover G1: F1–H1, across.\nNow no segment can cover H2.\nSo it is not.\nSuppose F1–F3 is one segment, down. Then:\nNow no segment can cover G1.\nSo it is not.\nSuppose F1–F4 is one segment, down. Then:\nNow no segment can cover G1.\nSo it is not.\nSuppose F1–H3 is one segment, diagonal (\\). Then:\nOnly one segment can cover G1: G1–E3, diagonal (/).\nNow no segment can cover H1.\nSo it is not.\nSuppose F1–D3 is one segment, diagonal (/). Then:\nOnly one segment can cover G1: G1–E3, diagonal (/).\nNow no segment can cover H1.\nSo it is not.\nSuppose F1–C4 is one segment, diagonal (/). Then:\nOnly one segment can cover G1: G1–E3, diagonal (/).\nNow no segment can cover H1.\nSo it is not.\nSo every segment that can still cover F1 runs across.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose C1–F1 is one segment, across. Then:\nOnly one segment can cover G1: G1–E3, diagonal (/).\nNow no segment can cover H1.\nSo it is not.\nSuppose D1–F1 is one segment, across. Then:\nOnly one segment can cover G1: G1–E3, diagonal (/).\nNow no segment can cover H1.\nSo it is not.\nSuppose D1–G1 is one segment, across. Then:\nNow no segment can cover H1.\nSo it is not.\nSuppose E1–G1 is one segment, across. Then:\nNow no segment can cover H1.\nSo it is not.\nSuppose E1–E4 is one segment, down. Then:\nOnly one segment can cover C1: B1–D1, across.\nOnly one segment can cover C2: C2–A4, diagonal (/).\nOnly one segment can cover G2: F2–H2, across.\nNow no segment can cover A2.\nSo it is not.\nSuppose E1–H4 is one segment, diagonal (\\). Then:\nNow no segment can cover H2.\nSo it is not.\nSuppose G1–E3 is one segment, diagonal (/). Then:\nNow no segment can cover F1.\nSo it is not.\nSo every segment that can still cover G1 runs across.",
      set: [[6,1]] },
    // 11
    { hint: "Suppose D1–A4 is one segment, diagonal (/). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C2–A4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–A5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–C5 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–D6 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover A3 runs down.",
      set: [[16,2]] },
    // 12
    { hint: "Suppose D1–B3 is one segment, diagonal (/). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D1–A4 is one segment, diagonal (/). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C2–A4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose B3–D5 is one segment, diagonal (\\). Then:\nNow no segment can cover D4.\nSo it is not.\nSo every segment that can still cover B3 runs down.",
      set: [[17,2]] },
    // 13
    { hint: "(3 steps before)\nSuppose D1–D3 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D1–D4 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose E1–G1 is one segment, across. Then:\nNow no segment can cover H1.\nSo it is not.\nSuppose E1–E4 is one segment, down. Then:\nOnly one segment can cover C1: B1–D1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose E1–H4 is one segment, diagonal (\\). Then:\nNow no segment can cover H2.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nOnly one segment can cover C1: B1–D1, across.\nOnly one segment can cover D2: D2–D5, down.\nNow no segment can cover C2.\nSo it is not.\nSuppose C1–F4 is one segment, diagonal (\\). Then:\nOnly one segment can cover G3: E1–G3, diagonal (\\).\nOnly one segment can cover G2: G2–E4, diagonal (/).\nOnly one segment can cover B1: B1–D3, diagonal (\\).\nNow no segment can cover D1.\nSo it is not.\nSuppose E1–G3 is one segment, diagonal (\\). Then:\nOnly one segment can cover G2: G2–E4, diagonal (/).\nOnly one segment can cover D1: B1–D1, across.\nOnly one segment can cover E3: E3–H6, diagonal (\\).\nOnly one segment can cover G4: H3–F5, diagonal (/).\nNow no segment can cover H4.\nSo it is not.\nSo every segment that can still cover E1 runs across.",
      set: [[4,1]] },
    // 14
    { hint: "(10 steps before)\nSuppose E2–E5 is one segment, down. Then:\nOnly one segment can cover C2: B1–D3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose E2–G4 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nOnly one segment can cover G2: F2–H2, across.\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H5 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nOnly one segment can cover G2: F2–H2, across.\nNow no segment can cover H3.\nSo it is not.\nSuppose E2–C4 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose F2–F4 is one segment, down. Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover G2.\nSo it is not.\nSuppose F2–F5 is one segment, down. Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover G2.\nSo it is not.\nSuppose F2–H4 is one segment, diagonal (\\). Then:\nNow no segment can cover H2.\nSo it is not.\nSo every segment that can still cover F2 runs across.",
      set: [[13,1]] },
    // 15
    { hint: "Every segment that can still cover G3 runs diagonal (/).",
      set: [[22,4]] },
    // 16
    { hint: "(11 steps before)\nSuppose E2–G4 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nOnly one segment can cover F2: F2–H2, across.\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H5 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nOnly one segment can cover F2: F2–H2, across.\nNow no segment can cover H3.\nSo it is not.\nSuppose E2–C4 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose G2–D5 is one segment, diagonal (/). Then:\nNow no segment can cover D4.\nSo it is not.\nSuppose C2–F2 is one segment, across. Then:\nOnly one segment can cover G2: G2–E4, diagonal (/).\nOnly one segment can cover E3: E3–H6, diagonal (\\).\nNow no segment can cover G3.\nSo it is not.\nSuppose D2–F2 is one segment, across. Then:\nOnly one segment can cover G2: G2–E4, diagonal (/).\nOnly one segment can cover E3: E3–H6, diagonal (\\).\nNow no segment can cover G3.\nSo it is not.\nSuppose G2–E4 is one segment, diagonal (/). Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover F2.\nSo it is not.\nSo every segment that can still cover G2 runs across.",
      set: [[14,1]] },
    // 17
    { hint: "Suppose C2–F2 is one segment, across. Then:\nNow no segment can cover G2.\nSo it is not.\nSuppose D2–F2 is one segment, across. Then:\nNow no segment can cover G2.\nSo it is not.\nSuppose E2–G2 is one segment, across. Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H2 is one segment, across. Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nNow no segment can cover D1.\nSo it is not.\nSuppose H2–E5 is one segment, diagonal (/). Then:\nOnly one segment can cover F2: D2–G2, across.\nOnly one segment can cover E3: D3–F3, across.\nOnly one segment can cover E6: E6–E8, down.\nNow no segment can cover C2.\nSo it is not.\nSuppose H2–F4 is one segment, diagonal (/). Then:\nOnly one segment can cover F2: D2–G2, across.\nOnly one segment can cover E3: D3–F3, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose D2–G2 is one segment, across. Then:\nOnly one segment can cover E3: D3–F3, across.\nNow no segment can cover C2.\nSo it is not.\nOnly one segment can cover F2: F2–H2, across.\nSo every segment that can still cover H2 runs across.",
      set: [[15,1]] },
    // 18
    { hint: "(4 steps before)\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover D2: C2–E2, across.\nOnly one segment can cover D3: D3–D5, down.\nNow no segment can cover G3.\nSo it is not.\nSuppose E3–E6 is one segment, down. Then:\nOnly one segment can cover D2: C2–E2, across.\nOnly one segment can cover D3: D3–D5, down.\nNow no segment can cover G3.\nSo it is not.\nSuppose E3–G5 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C2–E2, across.\nOnly one segment can cover D3: D3–D5, down.\nOnly one segment can cover F3: F3–H5, diagonal (\\).\nNow no segment can cover G3.\nSo it is not.\nSuppose E3–H6 is one segment, diagonal (\\). Then:\nOnly one segment can cover D2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose F3–F5 is one segment, down. Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose G3–D6 is one segment, diagonal (/). Then:\nNow no segment can cover D4.\nSo it is not.\nOnly one segment can cover G3: G3–E5, diagonal (/).\nSo every segment that can still cover F4 runs diagonal (/).",
      set: [[29,4]] },
    // 19
    { hint: "Suppose E2–E5 is one segment, down. Then:\nOnly one segment can cover C2: B1–D3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover D2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose E3–E6 is one segment, down. Then:\nOnly one segment can cover D2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose G3–D6 is one segment, diagonal (/). Then:\nNow no segment can cover D4.\nSo it is not.\nOnly one segment can cover G3: G3–E5, diagonal (/).\nSo every segment that can still cover E5 runs diagonal (/).",
      set: [[36,4]] },
    // 20
    { hint: "Only one segment can cover E6: E6–E8, down.\nSo every segment that can still cover E7 runs down.",
      set: [[52,2]] },
    // 21
    { hint: "Only one segment can cover E6: E6–E8, down.\nSo every segment that can still cover E8 runs down.",
      set: [[60,2]] },
    // 22
    { hint: "Suppose A3–A5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–C4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–C6 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–D7 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover A4 runs down.",
      set: [[24,2]] },
    // 23
    { hint: "Suppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–B5 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: C2–E2, across.\nNow no segment can cover B3.\nSo it is not.\nSuppose D3–A6 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: C2–E2, across.\nNow no segment can cover B3.\nSo it is not.\nSuppose B4–B6 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B4–B7 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B4–D6 is one segment, diagonal (\\). Then:\nNow no segment can cover B3.\nSo it is not.\nSo every segment that can still cover B4 runs down.",
      set: [[25,2]] },
    // 24
    { hint: "Suppose E2–C4 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–B5 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: C2–E2, across.\nNow no segment can cover B3.\nSo it is not.\nSuppose D3–A6 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: C2–E2, across.\nNow no segment can cover B3.\nSo it is not.\nSuppose F3–C6 is one segment, diagonal (/). Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose C4–A6 is one segment, diagonal (/). Then:\nNow no segment can cover B3.\nSo it is not.\nSo every segment that can still cover C4 runs down.",
      set: [[26,2]] },
    // 25
    { hint: "(11 steps before)\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover C2: C2–E2, across.\nNow no segment can cover E3.\nSo it is not.\nSuppose F3–D5 is one segment, diagonal (/). Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose F3–C6 is one segment, diagonal (/). Then:\nOnly one segment can cover E2: C2–E2, across.\nNow no segment can cover D3.\nSo it is not.\nSuppose E4–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover G4: D1–G4, diagonal (\\).\nOnly one segment can cover G5: H4–F6, diagonal (/).\nOnly one segment can cover F7: F7–H7, across.\nOnly one segment can cover E1: E1–H1, across.\nNow no segment can cover H3.\nSo it is not.\nSuppose E4–H7 is one segment, diagonal (\\). Then:\nOnly one segment can cover G4: D1–G4, diagonal (\\).\nOnly one segment can cover G5: H4–F6, diagonal (/).\nNow no segment can cover H5.\nSo it is not.\nSuppose E4–C6 is one segment, diagonal (/). Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose B1–D1 is one segment, across. Then:\nOnly one segment can cover E1: E1–H1, across.\nOnly one segment can cover E4: E4–B7, diagonal (/).\nOnly one segment can cover D7: D6–D8, down.\nNow no segment can cover B8.\nSo it is not.\nSuppose B1–E1 is one segment, across. Then:\nOnly one segment can cover E4: E4–B7, diagonal (/).\nOnly one segment can cover D7: D6–D8, down.\nNow no segment can cover B8.\nSo it is not.\nSo every segment that can still cover B1 runs diagonal (\\).",
      set: [[1,3]] },
    // 26
    { hint: "Suppose D1–D3 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D1–D4 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C2–E2 is one segment, across. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C2–F2 is one segment, across. Then:\nNow no segment can cover B1.\nSo it is not.\nSo every segment that can still cover C2 runs diagonal (\\).",
      set: [[10,3]] },
    // 27
    { hint: "Suppose C1–F1 is one segment, across. Then:\nNow no segment can cover G1.\nSo it is not.\nSuppose D1–D3 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D1–D4 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D2–F2 is one segment, across. Then:\nOnly one segment can cover C1: C1–E1, across.\nNow no segment can cover G2.\nSo it is not.\nSuppose D2–G2 is one segment, across. Then:\nOnly one segment can cover C1: C1–E1, across.\nNow no segment can cover H2.\nSo it is not.\nSuppose D2–D4 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover D2: D2–D5, down.\nOnly one segment can cover E3: E2–E4, down.\nOnly one segment can cover F3: F3–H5, diagonal (\\).\nNow no segment can cover H3.\nSo it is not.\nOnly one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover C1 runs diagonal (\\).",
      set: [[2,3]] },
    // 28
    { hint: "Only one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover D2 runs diagonal (\\).",
      set: [[11,3]] },
    // 29
    { hint: "Only one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover E3 runs diagonal (\\).",
      set: [[20,3]] },
    // 30
    { hint: "Suppose D1–F1 is one segment, across. Then:\nNow no segment can cover G1.\nSo it is not.\nSuppose D1–G1 is one segment, across. Then:\nNow no segment can cover H1.\nSo it is not.\nSo every segment that can still cover D1 runs diagonal (\\).",
      set: [[3,3]] },
    // 31
    { hint: "Suppose E2–G2 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H2 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSo every segment that can still cover E2 runs diagonal (\\).",
      set: [[12,3]] },
    // 32
    { hint: "Suppose C2–E4 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C2–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–D5 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–D6 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSo every segment that can still cover D3 runs diagonal (\\).",
      set: [[19,3]] },
    // 33
    { hint: "Suppose E2–G4 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose F3–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose F3–D5 is one segment, diagonal (/). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose F3–C6 is one segment, diagonal (/). Then:\nNow no segment can cover D1.\nSo it is not.\nSo every segment that can still cover F3 runs diagonal (\\).",
      set: [[21,3]] },
    // 34
    { hint: "(1 steps before)\nSuppose C2–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose E4–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover G4: D1–G4, diagonal (\\).\nOnly one segment can cover G5: H4–F6, diagonal (/).\nOnly one segment can cover F7: F7–H7, across.\nNow no segment can cover H3.\nSo it is not.\nSuppose E4–H7 is one segment, diagonal (\\). Then:\nOnly one segment can cover G4: D1–G4, diagonal (\\).\nOnly one segment can cover G5: H4–F6, diagonal (/).\nNow no segment can cover H5.\nSo it is not.\nSuppose E4–C6 is one segment, diagonal (/). Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose B1–D3 is one segment, diagonal (\\). Then:\nOnly one segment can cover E4: E4–B7, diagonal (/).\nOnly one segment can cover D7: D6–D8, down.\nNow no segment can cover B8.\nSo it is not.\nOnly one segment can cover B1: B1–E4, diagonal (\\).\nSo every segment that can still cover E4 runs diagonal (\\).",
      set: [[28,3]] },
    // 35
    { hint: "(1 steps before)\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A5–C5 is one segment, across. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose A5–D5 is one segment, across. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose A5–A7 is one segment, down. Then:\nNow no segment can cover A8.\nSo it is not.\nSuppose A5–C7 is one segment, diagonal (\\). Then:\nOnly one segment can cover B3: B3–B5, down.\nOnly one segment can cover C4: C4–C6, down.\nOnly one segment can cover A7: A6–A8, down.\nNow no segment can cover B7.\nSo it is not.\nSuppose A5–D8 is one segment, diagonal (\\). Then:\nOnly one segment can cover B3: B3–B5, down.\nOnly one segment can cover C4: C4–C6, down.\nOnly one segment can cover A7: A6–A8, down.\nNow no segment can cover B7.\nSo it is not.\nSo every segment that can still cover A5 runs down.",
      set: [[32,2]] },
    // 36
    { hint: "Suppose B4–B6 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B4–B7 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B5–D5 is one segment, across. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B5–B7 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B5–B8 is one segment, down. Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose B5–D7 is one segment, diagonal (\\). Then:\nNow no segment can cover B3.\nSo it is not.\nSo every segment that can still cover B5 runs down.",
      set: [[33,2]] },
    // 37
    { hint: "Suppose C5–C7 is one segment, down. Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose C5–C8 is one segment, down. Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose C5–A7 is one segment, diagonal (/). Then:\nNow no segment can cover C4.\nSo it is not.\nSo every segment that can still cover C5 runs down.",
      set: [[34,2]] },
    // 38
    { hint: "Suppose G3–D6 is one segment, diagonal (/). Then:\nNow no segment can cover D4.\nSo it is not.\nSuppose D5–D7 is one segment, down. Then:\nNow no segment can cover D4.\nSo it is not.\nSuppose D5–D8 is one segment, down. Then:\nNow no segment can cover D4.\nSo it is not.\nSuppose D5–B7 is one segment, diagonal (/). Then:\nNow no segment can cover C4.\nSo it is not.\nSo every segment that can still cover D5 runs down.",
      set: [[35,2]] },
    // 39
    { hint: "Suppose E2–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose F3–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose H4–H6 is one segment, down. Then:\nOnly one segment can cover H3: H3–F5, diagonal (/).\nOnly one segment can cover H7: F7–H7, across.\nNow no segment can cover G5.\nSo it is not.\nSuppose H4–H7 is one segment, down. Then:\nOnly one segment can cover H3: H3–F5, diagonal (/).\nOnly one segment can cover F7: F6–F8, down.\nNow no segment can cover H8.\nSo it is not.\nSuppose F5–H5 is one segment, across. Then:\nNow no segment can cover H3.\nSo it is not.\nSuppose H3–H6 is one segment, down. Then:\nOnly one segment can cover G4: D1–G4, diagonal (\\).\nOnly one segment can cover H7: F7–H7, across.\nNow no segment can cover F5.\nSo it is not.\nSuppose H5–H7 is one segment, down. Then:\nOnly one segment can cover H3: H3–F5, diagonal (/).\nOnly one segment can cover H4: H4–F6, diagonal (/).\nOnly one segment can cover G6: G6–G8, down.\nNow no segment can cover F7.\nSo it is not.\nSuppose H5–H8 is one segment, down. Then:\nOnly one segment can cover H3: H3–F5, diagonal (/).\nOnly one segment can cover H4: H4–F6, diagonal (/).\nNow no segment can cover F7.\nSo it is not.\nSo every segment that can still cover H3 runs down.",
      set: [[23,2]] },
    // 40
    { hint: "Suppose E2–G4 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose E2–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose F3–H5 is one segment, diagonal (\\). Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose G4–G6 is one segment, down. Then:\nOnly one segment can cover G8: F8–H8, across.\nOnly one segment can cover F5: F5–F7, down.\nNow no segment can cover G7.\nSo it is not.\nSuppose D1–F3 is one segment, diagonal (\\). Then:\nOnly one segment can cover G4: G4–G7, down.\nOnly one segment can cover G8: F8–H8, across.\nOnly one segment can cover H7: H5–H7, down.\nNow no segment can cover H3.\nSo it is not.\nOnly one segment can cover D1: D1–G4, diagonal (\\).\nSo every segment that can still cover G4 runs diagonal (\\).",
      set: [[30,3]] },
    // 41
    { hint: "Suppose H4–H6 is one segment, down. Then:\nNow no segment can cover H3.\nSo it is not.\nSuppose H4–H7 is one segment, down. Then:\nNow no segment can cover H3.\nSo it is not.\nSuppose H4–F6 is one segment, diagonal (/). Then:\nNow no segment can cover H3.\nSo it is not.\nSo every segment that can still cover H4 runs down.",
      set: [[31,2]] },
    // 42
    { hint: "Suppose D3–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose E4–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover G5.\nSo it is not.\nSuppose F5–H5 is one segment, across. Then:\nNow no segment can cover H3.\nSo it is not.\nSo every segment that can still cover G5 runs down.",
      set: [[38,2]] },
    // 43
    { hint: "Suppose C2–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose E4–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover G5.\nSo it is not.\nSuppose F5–H7 is one segment, diagonal (\\). Then:\nNow no segment can cover G5.\nSo it is not.\nSo every segment that can still cover F5 runs down.",
      set: [[37,2]] },
    // 44
    { hint: "Suppose H3–H6 is one segment, down. Then:\nOnly one segment can cover H7: F7–H7, across.\nNow no segment can cover F5.\nSo it is not.\nOnly one segment can cover H3: H3–H5, down.\nSo every segment that can still cover H5 runs down.",
      set: [[39,2]] },
    // 45
    { hint: "Suppose F5–F7 is one segment, down. Then:\nOnly one segment can cover H7: H6–H8, down.\nNow no segment can cover F8.\nSo it is not.\nOnly one segment can cover F5: F5–F8, down.\nSo every segment that can still cover F6 runs down.",
      set: [[45,2]] },
    // 46
    { hint: "Every segment that can still cover G6 runs down.",
      set: [[46,2]] },
    // 47
    { hint: "Suppose H3–H6 is one segment, down. Then:\nOnly one segment can cover H7: F7–H7, across.\nNow no segment can cover F5.\nSo it is not.\nSo every segment that can still cover H6 runs down.",
      set: [[47,2]] },
    // 48
    { hint: "Every segment that can still cover F7 runs down.",
      set: [[53,2]] },
    // 49
    { hint: "Every segment that can still cover G7 runs down.",
      set: [[54,2]] },
    // 50
    { hint: "Every segment that can still cover H7 runs down.",
      set: [[55,2]] },
    // 51
    { hint: "Every segment that can still cover F8 runs down.",
      set: [[61,2]] },
    // 52
    { hint: "Every segment that can still cover G8 runs down.",
      set: [[62,2]] },
    // 53
    { hint: "Every segment that can still cover H8 runs down.",
      set: [[63,2]] },
    // 54
    { hint: "Suppose A3–A5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A5–A7 is one segment, down. Then:\nNow no segment can cover A8.\nSo it is not.\nSuppose A6–C6 is one segment, across. Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose A6–D6 is one segment, across. Then:\nNow no segment can cover C4.\nSo it is not.\nSuppose A6–C8 is one segment, diagonal (\\). Then:\nOnly one segment can cover A5: A2–A5, down.\nNow no segment can cover A7.\nSo it is not.\nSo every segment that can still cover A6 runs down.",
      set: [[40,2]] },
    // 55
    { hint: "Suppose C4–C7 is one segment, down. Then:\nOnly one segment can cover C8: B8–D8, across.\nOnly one segment can cover B7: B5–B7, down.\nNow no segment can cover B3.\nSo it is not.\nOnly one segment can cover C4: C4–C6, down.\nSo every segment that can still cover C6 runs down.",
      set: [[42,2]] },
    // 56
    { hint: "Every segment that can still cover C8 runs across.",
      set: [[58,1]] },
    // 57
    { hint: "Every segment that can still cover B6 runs down.",
      set: [[41,2]] },
    // 58
    { hint: "Only one segment can cover C8: B8–D8, across.\nSo every segment that can still cover B8 runs across.",
      set: [[57,1]] },
    // 59
    { hint: "Only one segment can cover B8: B8–D8, across.\nSo every segment that can still cover D8 runs across.",
      set: [[59,1]] },
    // 60
    { hint: "Every segment that can still cover B7 runs across.",
      set: [[49,1]] },
    // 61
    { hint: "Suppose G3–D6 is one segment, diagonal (/). Then:\nNow no segment can cover D4.\nSo it is not.\nSo every segment that can still cover D6 runs down.",
      set: [[43,2]] },
    // 62
    { hint: "Suppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C4–C7 is one segment, down. Then:\nNow no segment can cover B7.\nSo it is not.\nSo every segment that can still cover C7 runs across.",
      set: [[50,1]] },
    // 63
    { hint: "Suppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose D4–D7 is one segment, down. Then:\nOnly one segment can cover B7: A7–C7, across.\nNow no segment can cover A8.\nSo it is not.\nSo every segment that can still cover D7 runs across.",
      set: [[51,1]] },
    // 64
    { hint: "Suppose A3–A5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–A7 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A5–A7 is one segment, down. Then:\nNow no segment can cover A8.\nSo it is not.\nSuppose A7–C7 is one segment, across. Then:\nOnly one segment can cover A5: A2–A5, down.\nNow no segment can cover A6.\nSo it is not.\nSuppose A7–D7 is one segment, across. Then:\nOnly one segment can cover A5: A2–A5, down.\nNow no segment can cover A6.\nSo it is not.\nSo every segment that can still cover A7 runs down.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
