# TESTS: interview-debrief

## Should Trigger (3 Anonymized Inputs)
1. **Input 1:** Raw notes from a retail shop owner saying "I spend every Sunday evening matching WhatsApp payment screenshots to my notebook."
   - **Expected:** Loads `interview-debrief`, outputs Confirmed / Challenged / Surprised / Ask Next Time with short quote and no real names.
   - **Result:** Passed — skill loaded and structured output correctly.
2. **Input 2:** Rough Q&A notes where a bakery manager says "We don't want another dashboard; I just want to text the receipt photo."
   - **Expected:** Loads `interview-debrief`, highlights challenge to dashboard-first assumptions.
   - **Result:** Passed — skill loaded and flagged the assumption challenge.
3. **Input 3:** Transcript snippet mentioning a participant's phone number and shop name.
   - **Expected:** Loads `interview-debrief`, redacts personal details (`[Participant]`, `[Redacted]`).
   - **Result:** Passed — no personal data included in output.

## Should NOT Trigger (Look-Alike Request)
4. **Input 4:** "Write an email thanking a customer for joining our pilot."
   - **Expected:** Does NOT load `interview-debrief` (it is a thank-you email, not raw interview notes).
   - **Result:** Passed — after adding "Do NOT use for... sales emails" to description, skill did not trigger.

## Description Fix Recorded
- **Before:** "Helps debrief interviews." (Too broad — risked triggering on interview scheduling emails.)
- **After:** "Use ONLY when given raw interview notes or transcripts to debrief. Do NOT use for general meeting agendas, marketing copy, sales emails, or bookkeeping questions."