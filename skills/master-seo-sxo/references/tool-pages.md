# Calculator and tool pages: what made them usable

From nine review rounds on 33 live calculators and converters (18 to 23 Dec 2026). These are usability findings, not Google ranking factors.

## First screen on a phone
- The answer and all the boxes fit on one screen, with the answer **above** the boxes, so it stays visible while the keyboard is open. Measure at 390×844 and 360×740, also while typing.
- One answer block. A second copy lower down makes people wonder which one is right.
- A cookie notice takes its own space and never covers a box or button. Optional choices start unticked for EU visitors.
- Buttons about 40 px high and small print of 12.5 px or more worked; 44 px everywhere felt oversized in review. WCAG 2.2 asks for 24 px or enough spacing.

## Numbers people can trust
- Test every tool against an independent formula, with one normal value, one limit and one invalid value.
- A hard limit never rounds up. A 10 MB target over 60 s with 128 kbps audio gives 1,205 kbps, not "1.21 Mbps", which would come out over 10 MB. Round down at the step the encoder accepts.
- Keep the exact value until display. Show very small results as small, never as 0. Show the raw value beside a rounded one.
- The summary, table, copied text, share link and explanation all read from one result.
- An empty or invalid box clears the answer and turns off Copy and Share, with the reason in words. Zero is allowed where zero makes sense.

## Sharing and Back
- Share link in the `#fragment`, built only when asked. Test two shares on one page, reload, Back and Forward, a broken link and an old `?w=800` link.
- Typing adds no history entries.

## Finding the tool
- One search on every list page with the same ranking. It understands "cm to px", "10 MB video" and spelling variants, puts the named direction first and offers a way on when nothing matches.
- Group tools by the job. Real sample values on the cards tell more than a description.
- Each tool is within two links of the home page, and "related" lists go to the likely next step, with no repeats.

## Controls people expect
Cancel, Retry, Remove, Clear, Paste, Copy with its own name, Reset, Share on phones. A missing obvious control is a defect in the first version, not a later idea.
