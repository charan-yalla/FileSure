# Manual test answer key

These are local format checks, not proof of MCA registration. Line 20 is blank and skipped. Line 50 contains a zero-width space. The full list includes duplicates.

## First 50 results

| Line | Result | Normalized input | Decoded fields and messages |
|---:|---|---|---|
| 1 | Valid | `U27320CT2017PLC007918` | Public limited Indian non-government company (PLC) · Chhattisgarh (CT) · 2017 · Unlisted · Industry 27320 · Registration 007918 |
| 2 | Valid | `L62010TG1983PLC003912` | Public limited Indian non-government company (PLC) · Telangana (TG) · 1983 · Listed · Industry 62010 · Registration 003912 |
| 3 | Valid | `U40109UR2001SGC025867` | State government company (SGC) · Uttarakhand (UR) · 2001 · Unlisted · Industry 40109 · Registration 025867 |
| 4 | Valid | `U36912PN2013PLC149288` | Public limited Indian non-government company (PLC) · Maharashtra (Pune registration) (PN) · 2013 · Unlisted · Industry 36912 · Registration 149288 |
| 5 | Valid | `L17111TZ1981PLC001109` | Public limited Indian non-government company (PLC) · Tamil Nadu (Coimbatore registration) (TZ) · 1981 · Listed · Industry 17111 · Registration 001109 |
| 6 | Valid | `U74999LH2021GOI011282` | Union government company (GOI) · Ladakh (LH) · 2021 · Unlisted · Industry 74999 · Registration 011282 |
| 7 | Valid | `U72501UP2020OPC129086` | One person company (OPC) · Uttar Pradesh (UP) · 2020 · Unlisted · Industry 72501 · Registration 129086 |
| 8 | Valid | `U00001DD1890NPL000001` | Nonprofit company (NPL) · Daman and Diu (DD) · 1890 · Unlisted · Industry 00001 · Registration 000001 |
| 9 | Valid | `U00001DN1890GAP000001` | Public guarantee and association (GAP) · Dadra and Nagar Haveli (DN) · 1890 · Unlisted · Industry 00001 · Registration 000001 |
| 10 | Valid | `U00001OR1890GAT000001` | Private guarantee and association (GAT) · Odisha (OR) · 1890 · Unlisted · Industry 00001 · Registration 000001 |
| 11 | Valid | `U12345MH2001ULL000012` | Public company with unlimited liability (ULL) · Maharashtra (MH) · 2001 · Unlisted · Industry 12345 · Registration 000012 |
| 12 | Valid | `U12345DL2002ULT000013` | Private company with unlimited liability (ULT) · Delhi (DL) · 2002 · Unlisted · Industry 12345 · Registration 000013 |
| 13 | Valid | `U12345KA2003FTC000014` | Private limited foreign company incorporated in India (FTC) · Karnataka (KA) · 2003 · Unlisted · Industry 12345 · Registration 000014 |
| 14 | Valid | `U12345TN2004FLC000015` | Public limited foreign company incorporated in India (FLC) · Tamil Nadu (TN) · 2004 · Unlisted · Industry 12345 · Registration 000015 |
| 15 | Valid | `U00001MH2026PTC000001` | Private limited Indian non-government company (PTC) · Maharashtra (MH) · 2026 · Unlisted · Industry 00001 · Registration 000001 |
| 16 | Valid | `AAA-0025` | Limited liability partnership · Prefix AAA · Serial 0025 · State, year and listing status unavailable |
| 17 | Valid | `ABC-0123` | Limited liability partnership · Prefix ABC · Serial 0123 · State, year and listing status unavailable |
| 18 | Valid | `ZZZ-9999` | Limited liability partnership · Prefix ZZZ · Serial 9999 · State, year and listing status unavailable |
| 19 | Valid | `AAA-0025` | Limited liability partnership · Prefix AAA · Serial 0025 · State, year and listing status unavailable |
| 21 | Valid | `U00000CT2017PLC007918` | Public limited Indian non-government company (PLC) · Chhattisgarh (CT) · 2017 · Unlisted · Industry 00000 · Registration 007918 · Advisory · industry — All the digits are zero. Check them against the original document. |
| 22 | Valid | `U27320CT2017PLC000000` | Public limited Indian non-government company (PLC) · Chhattisgarh (CT) · 2017 · Unlisted · Industry 27320 · Registration 000000 · Advisory · registration — All the digits are zero. Check them against the original document. |
| 23 | Valid | `U00000CT2017PLC000000` | Public limited Indian non-government company (PLC) · Chhattisgarh (CT) · 2017 · Unlisted · Industry 00000 · Registration 000000 · Advisory · industry — All the digits are zero. Check them against the original document. · Advisory · registration — All the digits are zero. Check them against the original document. |
| 24 | Valid | `AAA-0000` | Limited liability partnership · Prefix AAA · Serial 0000 · State, year and listing status unavailable · Advisory · serial — All the digits are zero. Check them against the original document. |
| 25 | Invalid | `X27320CT2017PLC007918` | listing — Replace "X" at the start of the CIN with L for listed or U for unlisted. |
| 26 | Invalid | `U27A20CT2017PLC007918` | industry — Replace "A" at position 4 with a digit from 0 to 9. |
| 27 | Invalid | `U27320C12017PLC007918` | state — Replace "1" at position 8 with a letter from A to Z. |
| 28 | Invalid | `U27320ZZ2017PLC007918` | state — Unknown state code "ZZ". Check characters 7 and 8 of the CIN. |
| 29 | Invalid | `U27320CT20A7PLC007918` | year — Replace "A" at position 11 with a digit from 0 to 9. |
| 30 | Invalid | `U27320CT0000PLC007918` | year — The year cannot be 0000. Enter the four-digit year the company was incorporated. |
| 31 | Invalid | `U27320CT9999PLC007918` | year — 9999 is in the future. Check the year and enter 2026 or earlier. |
| 32 | Invalid | `U27320CT2017P1C007918` | companyType — Replace "1" at position 14 with a letter from A to Z. |
| 33 | Invalid | `U27320CT2017XYZ007918` | companyType — Unknown company type code "XYZ". Check characters 13 to 15 of the CIN. |
| 34 | Invalid | `U27320CT2017PLC00791X` | registration — Replace "X" at position 21 with a digit from 0 to 9. |
| 35 | Invalid | `U27320CT2017PLC00791` | identifier — A CIN needs 21 characters. This entry has 20. |
| 36 | Invalid | `U27320CT2017PLC0079180` | identifier — A CIN needs 21 characters. This entry has 22. |
| 37 | Invalid | `U27320ZZ2017XYZ007918` | state — Unknown state code "ZZ". Check characters 7 and 8 of the CIN. · companyType — Unknown company type code "XYZ". Check characters 13 to 15 of the CIN. |
| 38 | Invalid | `U27320CT20A7PLC00791X` | year — Replace "A" at position 11 with a digit from 0 to 9. · registration — Replace "X" at position 21 with a digit from 0 to 9. |
| 39 | Invalid | `U00000ZZ2017PLC000000` | Advisory · industry — All the digits are zero. Check them against the original document. · state — Unknown state code "ZZ". Check characters 7 and 8 of the CIN. · Advisory · registration — All the digits are zero. Check them against the original document. |
| 40 | Invalid | `U27320 CT2017PLC007918` | identifier — A CIN needs 21 characters. This entry has 22. · identifier — Check the space at position 7. Use only letters and numbers in a CIN. |
| 41 | Invalid | `AAA0025` | hyphen — Add a hyphen (-) after the first three letters, as in AAA-0025. |
| 42 | Invalid | `AAA–0025` | hyphen — Replace the dash at position 4 with a hyphen (-), as in AAA-0025. |
| 43 | Invalid | `AAA 0025` | hyphen — Replace the space at position 4 with a hyphen (-), as in AAA-0025. |
| 44 | Invalid | `AA1-0025` | prefix — Replace "1" at position 3 with a letter from A to Z. |
| 45 | Invalid | `AAA-00O5` | serial — Replace "O" at position 7 with a digit from 0 to 9. |
| 46 | Invalid | `AAA-123` | identifier — An LLPIN needs 8 characters. This entry has 7. Use the format AAA-0025. |
| 47 | Invalid | `AAA-12345` | identifier — An LLPIN needs 8 characters. This entry has 9. Use the format AAA-0025. |
| 48 | Invalid | `AAA-00５5` | serial — Replace "５" at position 7 with a digit from 0 to 9. |
| 49 | Invalid | `AAA-0 25` | serial — Replace the space at position 6 with a digit from 0 to 9. |
| 50 | Invalid | `AAA-00​5` | serial — Replace the hidden character at position 7 with a digit from 0 to 9. |
| 51 | Invalid | `AAA-0025 BBB-1234` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |

## After Show more

| Line | Result | Normalized input | Decoded fields and messages |
|---:|---|---|---|
| 52 | Invalid | `AAA-0025,BBB-1234` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 53 | Invalid | `AAA-0025BBB-1234` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 54 | Invalid | `U27320CT2017PLC007918AAA-0025` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 55 | Invalid | `AAA-0025U27320CT2017PLC007918` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 56 | Invalid | `U27320CT2017PLC007918L62010TG1983PLC003912` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 57 | Invalid | `AAA-0025, U27320CT2017PLC007918 BBB-1234` | identifier — Multiple identifiers detected. Enter one CIN or LLPIN per line. |
| 58 | Invalid | `123456` | identifier — Enter a 21-character CIN like U27320CT2017PLC007918 or an LLPIN like AAA-0025. |
| 59 | Invalid | `NOT_AN_IDENTIFIER` | identifier — Enter a 21-character CIN like U27320CT2017PLC007918 or an LLPIN like AAA-0025. |
| 60 | Invalid | `U27320CG2017PLC007918` | state — Unknown state code "CG". Check characters 7 and 8 of the CIN. |
| 61 | Invalid | `U27320UT2017PLC007918` | state — Unknown state code "UT". Check characters 7 and 8 of the CIN. |
| 62 | Invalid | `U27320TS2017PLC007918` | state — Unknown state code "TS". Check characters 7 and 8 of the CIN. |
| 63 | Invalid | `U27320OD2017PLC007918` | state — Unknown state code "OD". Check characters 7 and 8 of the CIN. |
| 64 | Invalid | `U27320LA2017PLC007918` | state — Unknown state code "LA". Check characters 7 and 8 of the CIN. |
| 65 | Invalid | `U27320UK2017PLC007918` | state — Unknown state code "UK". Check characters 7 and 8 of the CIN. |
| 66 | Invalid | `U27320DH2017PLC007918` | state — Unknown state code "DH". Check characters 7 and 8 of the CIN. |

