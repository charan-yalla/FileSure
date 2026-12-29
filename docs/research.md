# What can we establish offline?

The checker can report whether an identifier follows a documented pattern and explain its fields. It cannot confirm assignment, active status, current listing, address or ownership. For those questions use MCA's [Find CIN](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html), [Find LLPIN](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html) and master data services. No registry requests are planned.

## What the two results mean

**Valid** means the identifier passes the local format rules, including recognized CIN state and company type codes. **Invalid** means a rule failed. Unsupported codes are errors under this checker’s policy. They do not prove the identifier was never issued. This is a product decision for binary output, not an MCA classification. The checker tests the industry field for five digits only and does not verify the economic activity.

All-zero industry codes, CIN registration numbers and LLPIN serial numbers each produce a non-blocking advisory. The sources below describe widths and examples. I found no authoritative rule excluding these values universally. This also does not establish that MCA issues such numbers. An error elsewhere still makes the row invalid. Year 0000 is a separate calendar error.

## CIN

The government [Annual Survey of Industries manual 2024–25, §§3.3.3–3.3.3.1](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) gives the structure and ownership table. MCA's lookup also asks for six registration digits. The following example comes from a [SEBI-hosted filing](https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1751438540958.pdf#page=126).

| Positions (1–21) | U27320CT2017PLC007918 | Meaning and checks |
|---|---|---|
| 1 | U | U unlisted, L listed. Describe the encoded status only. |
| 2–6 | 27320 | Five industry digits. Keep as text. The manual references NIC 2004. Avoid guessing descriptions across classification revisions. |
| 7–8 | CT | Two ASCII letters for registration jurisdiction. See exceptions below. |
| 9–12 | 2017 | Four incorporation year digits. Flag 0000 or a future year as implausible using the current Indian calendar year. This is a product rule. |
| 13–15 | PLC | Three ASCII letters for company category. |
| 16–21 | 007918 | Six registration digits. Preserve leading zeros. |

### Company categories

Use the ASI table above as the primary classification reference. These are descriptions of codes, insufficient for legal conclusions about a company today.

| Codes | Interpretation in order |
|---|---|
| PLC / PTC | Indian non-government public / private limited |
| GOI / SGC | Union / state government company |
| FLC / FTC | Foreign company incorporated in India, public / private limited under the manual's classification |
| ULL / ULT | Unlimited liability, public / private |
| GAP / GAT | Guarantee and association, public / private |
| NPL | Nonprofit. The manual uses the historical Section 25 label. Avoid stating a current legal section. |
| OPC | One person company. The [Uttar Pradesh startup portal](https://www.startinup.up.gov.in/crm/Welcome/startup_user_details/31633366313334626261323939346165346439303233613931303364653131633661373863633937363963306665323036613364383937373131393333616462373761633337336633646165303762363064663732336665353933626561656265363464353133383262356130386663383733323333306335366338643636365a62306f2f7271756a58616e5a44346f4436524355486e584e67634562305868465a42724a5237323931633d) publishes U72501UP2020OPC129086. This code is absent from the ASI table. |

The [practitioner guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) calls FLC financial leasing and describes FTC as a foreign subsidiary. Prefer the government table and display the raw code alongside the label. Do not infer a parent company or a specific business activity.

### State and territory coverage

The [practitioner table](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) is a starting inventory. I could not establish a complete MCA list covering all dates. Keep source notes per exception. Never validate against postal abbreviations alone.

| Region group | Supported mappings from the guide |
|---|---|
| North | CH Chandigarh, DL Delhi, HR Haryana, HP Himachal Pradesh, JK Jammu and Kashmir, PB Punjab, RJ Rajasthan, UP Uttar Pradesh |
| East and centre | BR Bihar, JH Jharkhand, MP Madhya Pradesh, OR Odisha, WB West Bengal |
| Northeast | AR Arunachal Pradesh, AS Assam, MN Manipur, ML Meghalaya, MZ Mizoram, NL Nagaland, SK Sikkim, TR Tripura |
| West | GA Goa, GJ Gujarat, MH Maharashtra |
| South and islands | AN Andaman and Nicobar Islands, AP Andhra Pradesh, KA Karnataka, KL Kerala, LD Lakshadweep, PY Puducherry, TN Tamil Nadu, TG Telangana |
| Historical territory labels | DD Daman and Diu, DN Dadra and Nagar Haveli. Preserve each label as encoded. |

Published records add important cases. Each example establishes observed use, without establishing the complete period of validity.

| Code | Supported label | Evidence |
|---|---|---|
| CT | Chhattisgarh | [U27320CT2017PLC007918](https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1751438540958.pdf#page=126) |
| UR | Uttarakhand | [U40109UR2001SGC025867](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/05/20250505219647380.pdf#page=3) |
| PN | Maharashtra, Pune registration | [U36912PN2013PLC149288](https://www.sebi.gov.in/sebi_data/attachdocs/mar-2024/1711629761734.pdf#page=76) |
| TZ | Tamil Nadu, Coimbatore registration | [L17111TZ1981PLC001109](https://www.sebi.gov.in/sebi_data/commondocs/superidc_p.pdf) |
| TG | Telangana | [L62010TG1983PLC003912](https://www.sebi.gov.in/sebi_data/commondocs/oct-2025/Hypersoft%20Technologies%20Limited_LO_p.pdf#page=1) illustrates why a year before state formation is possible. |

### Targeted checks before enforcing the code lists

- **Ladakh**. The [SIDCO order issued in Leh](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf#page=1) lists U74999LH2021GOI011282. Accept LH. LA remains unsupported.
- **Telangana**. The [MCA June 2014 newsletter](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) documents the AP to TG change. Accept both, without restricting incorporation dates or substituting TS.
- **Territories and historical names**. Keep [DN for Dadra and Nagar Haveli](https://cdn.s3waas.gov.in/s35878a7ab84fb43402106c575658472fa/uploads/2024/01/2024011260.pdf#page=1), [DD for Daman and Diu](https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2026/05/202605052063227801.pdf#page=1) and [OR for Odisha](https://sambalpur.odisha.gov.in/sites/default/files/2025-03/Account%201.pdf#page=1). These labels reflect the identifier. Do not infer present boundaries or replace OR with OD.
- **Conflicting abbreviations**. [MCA’s June 2022 statistical bulletin, Table 14](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) uses CG, UK and DH for reporting. It is not a list of CIN assignments. The practitioner guide suggests CG and UT. I could not corroborate these alternatives in issued CINs. Keep CT, UR and DN. Reject CG, UT, UK and DH under the local rules.
- **Company types**. Retain the eleven ASI categories plus OPC, including the less common GAP, GAT, ULL, ULT and NPL. No support was found for XYZ. Reject all unlisted types. A three-letter shape alone is insufficient.
- **Coverage limit**. Neither the ASI manual nor these examples establish an exhaustive historical register. A genuine but unlisted code can fail. Add new codes with a source and a regression test. Never silently replace a submitted code.

## LLPIN

[MCA's Kerala LLP list](https://www.mca.gov.in/Ministry/pdf/ListLLProcKerala_11062018.pdf#page=1) includes AAA-0025 and AAA-0700. The [format guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) corroborates three letters, a literal hyphen and four digits. That is seven alphanumeric characters and eight displayed characters. Treat the prefix as opaque. Report LLP only and omit listing, state, year and company category. Foreign registration identifiers are outside this scope.

## Examples covered by Vitest

| Input or condition | Expected outcome |
|---|---|
| Space-padded aaa-0025 | Valid after trimming and ASCII uppercasing |
| AAA0025 or AAA–0025 | Explain that position 4 needs an ASCII hyphen |
| AA1-0025 | Third prefix character must be a letter |
| U27320CT20A7PLC00791X | Report year and registration digit errors independently |
| U27320ZZ2017XYZ007918 | Invalid with separate errors for ZZ and XYZ. |
| A short CIN | Give expected and actual length before checking shifted fields |
| All-zero serial or industry field | Valid with an advisory if all other checks pass. |
| Historical year, leading zeros, TG before 2014 | Avoid arbitrary lower year limits and date-based jurisdiction rejection |
| CRLF, blank lines, duplicates | Preserve original line numbers and duplicates. Skip blank lines. |
| Full-width digits, internal spaces, invisible separators | Explain the offending character and position. Never silently repair it. |
