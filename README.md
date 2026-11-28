# 4-bit Logic Unit using Gates and 4:1 MUX

An interactive web demonstration of the Computer Organisation mini project by Group J, Department of Computer Science & Engineering, Budge Budge Institute of Technology (BBIT), Academic Session 2026–27.

## Project overview

The circuit performs four bitwise logical operations on two 4-bit inputs, A and B. Two selection inputs, S1 and S0, control a 4-to-1 multiplexer.

| S1S0 | Operation | Output |
|---|---|---|
| 00 | AND | A AND B |
| 01 | OR | A OR B |
| 10 | XOR | A XOR B |
| 11 | NOT | NOT A (B is ignored) |

The web simulator accepts two 4-bit binary operands, lets the visitor select an operation, and displays the 4-bit binary and decimal result.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a web browser.
3. Enter 4-bit binary values and select an operation.

No framework, package installation, or build step is required.

## Publish with GitHub Pages

1. Create a public repository on GitHub.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root (or upload the contents of this website folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages section.

## Verification

The accompanying project report describes truth-table verification and an exhaustive software check of 1,024 combinations (16 values of A × 16 values of B × 4 select codes), with zero failures.

## Project team — Group J

- Kakoli Mandal 
- Swastika Brahma 
- Rupanjana Ghosh 
- Ankita Manna 

**Subject:** Computer Organisation  
**Department:** Computer Science & Engineering  
**Institute:** Budge Budge Institute of Technology (BBIT), Kolkata  
**Semester:** 3rd  
**Academic Session:** 2026–27
# 4-bit-Logic-Unit-using-MUX
4-bit Logic Unit using AND, OR, XOR, NOT gates and 4:1 MUX
