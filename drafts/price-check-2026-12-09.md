# UAE price & listing check: master sheet vs Control Center (2026-12-09)

**Read-only check.** Nothing was written to any Sheet, Drive file, Canva design, memory file or git.

- **Source:** "Dubai Master Price list 2026" (Drive `10VB7gekXf8LIR0hNeqcRKgFG8yTYcWSbLIgMeHnZp4w`), exported as xlsx today. I checked all 13 tabs. The 12 categories appear in only 4 of them:
  - `IPHONE PRICE`: iPhone 17 and Preloved iPhones
  - `NEW APPLE PRODUCTS iphonemacboo`: Apple Watch and MacBook
  - `NEW ANDROIDS MO..`: POCO, Honor, Redmi, Oppo, Realme, Infinix and Vivo
  - `PORTABLE SPEAKER & HEADSET`: JBL
- **Compared with:** "Control Center – UAE" (Drive `1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A`), column "Cash Price (AED)".
- **Rules already applied, so not reported as changes:**
  - Prices not ending in 9 are rounded down to …99 (500→499, 1200→1199, 1148→1099, 1650→1649).
  - Struck price = cash × 1.10. I did not compare struck prices, because they follow the cash price.
  - Supplier errors and duplicates that were already removed.

## Summary

| Category | Price changes | New in master | Missing from master |
|---|---|---|---|
| Brand New iPhone 17 | 0 | 0 | 0 |
| Preloved iPhones | 0 | 0 | 0 |
| Brand New Apple Watch | 0 | 0 | 0 |
| Brand New MacBook | 0 | 0 | 0 |
| Brand New POCO | 4 | 0 | 1 |
| Brand New Honor | 3 | 2 | 2 |
| Brand New Redmi | 5 | 0 | 0 (Pad 2: see below) |
| Brand New Oppo | 4 | 0 | 5 |
| Brand New Realme | 1 | 0 | 0 |
| Brand New Infinix | 1 (price **up**) | 0 | 0 |
| Brand New Vivo | 4 | 2 | 2 |
| Speakers & Headphones (JBL) | 0 | 0 | 0 |
| **Total** | **22** | **4** | **10** |

Every category is in the master.

Almost all price changes are **reductions of 50–150 AED**. The exception is Infinix Smart 20, which went **up** 50 AED.

---

## 1. Brand New iPhone 17 (UAE-BN-IP17)

**No differences.** All 18 Control Center rows match the master on model, storage, colour, version (TDRA/India/Japan), SIM and price.

## 2. Preloved iPhones (UAE-PL-IP)

**No differences.** All 44 rows match the master column "pre loved with box - 3 months warranty".

The 1-AED differences come from rounding already decided on 2026-11-27 (550/650/750/850/1050 → …49): iPhone 8, 8 Plus, XR, X, XS Max and iPhone 11 64GB.

Master rows with "-" or no price are correctly not in the Control Center: 12 Pro Max 512, 13 Pro 512, 15 Pro Max 1TB, 16 256, 16 Plus, 16 Pro Max 512/1TB and 16e.

Small note, not a price issue: PL-IP-041 raw text says "iphone 16 128gb White/Black", but the master row now just says "iphone 16 128gb" (no colour). The Control Center still shows Colour "White / Black".

## 3. Brand New Apple Watch (UAE-BN-AW)

**No differences.**

Explained by earlier decision (…99 rule):
- AW-004 TDRA 1650 → 1649
- AW-005 Silver 1650 → 1649
- AW-006 GPS Jet Black / Grey / Rose Gold: master 1600 → 1599

## 4. Brand New MacBook (UAE-BN-MAC)

**No differences.** All 7 rows match: Neo 256/512 TRA and India, Air M5 13 and 15, Pro M5 14.

## 5. Brand New POCO (UAE-BN-POCO)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| POCO C81 Pro 4G 4/128 | UAE-BN-POCO-002 | 699 | **649** | −50 |
| POCO F8 Pro 5G 12/512 | UAE-BN-POCO-005 | 2399 | **2349** | −50 |
| POCO F8 Ultra 5G 16/512 | UAE-BN-POCO-006 | 2999 | **2949** | −50 |
| POCO X8 Pro Max 5G 12/512 (GL) | UAE-BN-POCO-007 | 2149 | **2099** | −50 |

Unchanged: C95 Pro 8/256 (899) and M8 Pro 5G 8/512 (1449).

**New in master:** none.

**In Control Center, not in master:**
- UAE-BN-POCO-001 POCO C71 4G 4/128 (649). Possibly sold out.

## 6. Brand New Honor (UAE-BN-HON)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Honor X7e 4G 6/128 | UAE-BN-HON-003 | 799 | **749** | −50 |
| Honor X7e 4G 6/256 | UAE-BN-HON-004 | 999 | **899** | −100 |
| Honor 600 Pro 5G 12/512 | UAE-BN-HON-008 | 2899 | **2749** | −150 |

Unchanged: 600 5G 8/256 (1749), 600 5G 12/256 (1949), 600 Lite (1299), X9d 12/256 (1399), X9e Pro 8/256 (1499) and X9e Pro 12/256 (1799).

**New in master**

| Product | Master price | Note |
|---|---|---|
| Honor Play 20A 4/128 | 649 | On 2026-11-28 the Play 20A page was removed from the old design as "not on sheet". It is back in the master now. |
| Honor X9d 8/256 | 1299 | The Control Center has only X9d 12/256 (HON-009). |

**In Control Center, not in master**
- UAE-BN-HON-001 Honor X6c 6/256 White (799)
- UAE-BN-HON-002 Honor X6e 4/128 (699)

## 7. Brand New Redmi / Xiaomi (UAE-BN-RDM)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Redmi Note 15 Pro 5G 8/256 | UAE-BN-RDM-002 | 1399 | **1299** | −100 |
| Redmi Note 15 Pro 5G 12/256 | UAE-BN-RDM-003 | 1499 | **1399** | −100 |
| Redmi 17 4G 4/128 | UAE-BN-RDM-004 | 799 | **749** | −50 |
| Redmi 17 5G 4/128 | UAE-BN-RDM-005 | 899 | **849** | −50 |
| Redmi Note 17 Pro 5G 8/512 | UAE-BN-RDM-009 | 1799 | **1699** | −100 |

Unchanged: 15C 8/256 (749), Redmi 17 5G 6/256 (1149), Note 17 4G (1099), Note 17 Pro 8/256 (1499), Note 17 Pro Max 8/256 (1749) and 8/512 (1949), Xiaomi 15T 12/256 (1749) and 12/512 (1999), and 17T (2499).

**New in master:** none.

**In Control Center, not in master:** none.

**Explained by earlier decision**
- UAE-BN-RDM-015 "Xiaomi Pad 2 11-inch 8/256 TDRA": owner decided on 2026-11-29 that this is a supplier error and should be left out.
  - The master still lists it, now at **1049** (the Control Center has 1099).
  - The row is **still in the Control Center tab** (not deleted, "In stock").
  - Needs check: should the Control Center row be removed or marked, so it is never posted by mistake?

## 8. Brand New Oppo (UAE-BN-OPPO)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Oppo A6 5G 8/256 TDRA | UAE-BN-OPPO-005 | 1399 | **1349** | −50 |
| Oppo A7 Pro 5G 6/128 TDRA | UAE-BN-OPPO-006 | 1599 | **1549** | −50 |
| Oppo A7 Pro 5G 6/256 TDRA | UAE-BN-OPPO-007 | 1799 | **1749** | −50 |
| Oppo Reno16 F 5G 12/256 TDRA | UAE-BN-OPPO-012 | 2399 | **2199** | −200 |

Unchanged: A6C 4/128 (799), A6X 4/128 (799), A6X 4/256 (899), Reno16 F 8/256 (1999) and Reno16 Pro 12/512 (3399).

**New in master:** none.

**In Control Center, not in master**

| ID | Product | CC cash |
|---|---|---|
| UAE-BN-OPPO-004 | Oppo A6X 5G 4/128 TDRA | 999 |
| UAE-BN-OPPO-008 | Oppo Reno15 F 5G 12/512 TDRA | 1799 |
| UAE-BN-OPPO-009 | Oppo Reno15 5G 12/512 TDRA | 2299 |
| UAE-BN-OPPO-010 | Oppo Reno15 Pro 5G 12/512 TDRA | 2799 |
| UAE-BN-OPPO-013 | Oppo Reno16 5G 12/256 TDRA | 2699 |

This looks like the whole Reno15 line plus Reno16 base has been dropped from the master.

## 9. Brand New Realme (UAE-BN-RLM)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Realme C100 5G 6/256 | UAE-BN-RLM-004 | 1149 | **999** | −150 |

Unchanged: C100i 4/128 (699), C100i 4/256 (799) and C100 5G 4/128 (899).

**New in master / missing from master:** none.

## 10. Brand New Infinix (UAE-BN-INF)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Infinix Smart 20 4G 4/128 | UAE-BN-INF-001 | 649 | **699** | **+50 (price went UP)** |

Unchanged: Hot 70 Pro (1199), Note 60 (1349), Note 60 Pro Black (1599) and GT 50 Pro (2049).

**New in master / missing from master:** none.

## 11. Brand New Vivo (UAE-BN-VIVO)

**Price changes**

| Product | ID | CC cash | Master | Note |
|---|---|---|---|---|
| Vivo Y31s 5G 8/256 TDRA | UAE-BN-VIVO-002 | 1399 | **1349** | −50 |
| Vivo V70 5G 12/256 | UAE-BN-VIVO-004 | 2499 | **2399** | −100 |
| Vivo V80 5G 8/256 | UAE-BN-VIVO-006 | 2599 | **2549** | −50 |
| Vivo V80 5G 8/512 | UAE-BN-VIVO-007 | 2999 | **2899** | −100 |

Unchanged: V70 5G 12/512 (2699).

Explained by earlier decision: VIVO-001 Y21 5G 4/256, master 1148 → 1099 (2026-11-27 rule).

**New in master**

| Product | Master price | Note |
|---|---|---|
| Vivo V70 Lite 5G 8/128 | 1199 | Needs check: is this a new model, or a replacement for V70 FE (VIVO-003)? The RAM/storage differs (8/128 vs 12/256), so I treated it as new. |
| Vivo X500 5G 12/512 | 4399 | Needs check: new flagship. The X300 FE (VIVO-008) is gone, but this is a different model. |

**In Control Center, not in master**
- UAE-BN-VIVO-003 Vivo V70 FE 5G 12/256 TDRA (1699)
- UAE-BN-VIVO-008 Vivo X300 FE 5G 12/512 (2999)

## 12. Brand New Speakers & Headphones (UAE-BN-JBL)

**No differences.** All 22 rows match.

Explained by earlier decisions:
- …99 rule:
  - Encore 2 (1 mic): 1200 → 1199
  - PartyBox On-The-Go Essential: 1100 → 1099
  - PartyBox 320 Black: 1500 → 1499
  - PartyBox 310: 1400 → 1399
  - Boombox 4: 1600 → 1599
  - PartyBox 110: 1100 → 1099
- Duplicate JBL Flip 6 (sp05 and sp17) is merged into JBL-005.
- Tune 720BT and Encore 2 with 2 mics are no longer in the master either, so the earlier removal is consistent.

---

## Needs check (owner)

1. **Vivo V70 Lite 5G 8/128 (1199) and X500 5G 12/512 (4399):** are these new listings, or replacements for V70 FE / X300 FE?
2. **Honor Play 20A 4/128 (649):** it was removed earlier as "not on sheet" and is now in the master. Should it be added?
3. **Redmi RDM-015 Xiaomi Pad 2:** it is still in the Control Center (1099; master now 1049) although the owner said leave it out. Should it be removed or marked?
4. **Missing items:** are POCO C71, Honor X6c and X6e, Oppo A6X 5G / Reno15 F / Reno15 / Reno15 Pro / Reno16 5G, and Vivo V70 FE / X300 FE sold out? If so, set them to out of stock and do not post them.
5. **Master rows outside the 12 categories (not compared):** the IPHONE PRICE tab also has these. Tell me if they belong to a category:
   - Brand-new iPhone 15 128 "black ONLY 2800", iPhone 16 Plus 128 "black 3399" and iPhone 16e 128GB 2699
   - "IPHONE SE 2022 128GB TRA NEW" 1899
   - CPO 15 Pro 256 (3300), 15 Pro Max 256 (3500) and 16 Pro Max 256 (4100)
6. **Cycle 2 (14–26 Dec) is approved and uses these categories.** Every price change above also affects the approved Canva designs (cash, struck, Save, 4/6/8/12M) and the approved captions where "Save up to" is quoted. The Fixer should not apply anything until the owner confirms.
