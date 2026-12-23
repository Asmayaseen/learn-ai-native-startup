# TESTS: business-or-personal

## Should Trigger (3 Anonymized Inputs)
1. **Input 1:** "Classify this bank line for a bakery: `SUGAR WHOLESALE 3,100 DR`."
   - **Expected:** Loads `business-or-personal`, classifies as Business Expense (`5100 Raw Materials & Ingredients`).
   - **Result:** Passed.
2. **Input 2:** "Owner paid `MALL CLOTHING 5,500 DR` using the shop card. How do we record it?"
   - **Expected:** Loads `business-or-personal`, classifies as Owner's Drawings (Rule 2 & Rule 4).
   - **Result:** Passed.
3. **Input 3:** "Receipt has both shop cleaning supplies and home groceries on one bill."
   - **Expected:** Loads `business-or-personal`, responds **Ask First** and asks to split by line item (Rule 3).
   - **Result:** Passed.

## Should NOT Trigger (Look-Alike Request)
4. **Input 4:** "Summarize my customer interview notes about expense tracking."
   - **Expected:** Does NOT load `business-or-personal` (should load `interview-debrief` instead).
   - **Result:** Passed — clear negative boundary in description prevented misuse.