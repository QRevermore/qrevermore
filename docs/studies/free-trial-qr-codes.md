# What happens to a QR code after the free trial?

Method of the study behind `/free-trial-qr-codes`, written on 28 December 2026, before any code was
made. The page shows the results only when every code has been scanned again.

## Question

When a free trial ends, what does a person see when they scan a dynamic code made during it?

## Tools

Found with web searches for free trials of dynamic QR codes that need no card. A tool is in the study
when its **own site**, read on 28 December 2026:

1. offers a free trial that includes dynamic codes, and gives its length;
2. says that no card is needed, or that nothing is charged without subscribing.

| Tool                                             | `trial` in the address  | Trial   | What it says happens next                              |
| ------------------------------------------------ | ----------------------- | ------- | ------------------------------------------------------ |
| ConnectQR                                        | `connectqr`             | 14 days | Free plan; the newest codes above its limit are paused |
| OpenQR                                           | `openqr`                | 14 days | Codes keep working after a screen of about 3 seconds   |
| QR Code Generator (qr-code-generator.com)        | `qr-code-generator`     | 14 days | Dynamic codes stop                                     |
| QRFY                                             | `qrfy`                  | 7 days  | Dynamic codes stop                                     |
| Scanova                                          | `scanova`               | 14 days | Dynamic codes stop                                     |
| The QR Code Generator (the-qrcode-generator.com) | `the-qr-code-generator` | 14 days | Two dynamic codes stay active, with ads                |
| Uniqode                                          | `uniqode`               | 14 days | Dynamic codes stop                                     |

The sources are in `apps/web/content/study/tools.ts`. Left out: QR.io (7-day trial), whose pages say
neither of the two things in rule 2. The search can't have found every tool: the study doesn't claim to.

Rules fixed in advance:

- A tool that asks for a card at sign-up is removed, and the page says so.
- No tool is removed or added because of its result.

## By 5 January 2027

For each tool, in a new account on the free trial:

1. Enter no payment detail. If a card is asked for, stop, take a capture and note it.
2. Make **one dynamic URL code**, with the default settings, to
   `https://qrevermore.com/?trial=<name in the table>`.
3. Download it as a PNG and keep the file: the same file is scanned both times.
4. Read what it contains with <https://qrevermore.com/qr-code-reader>: our address (`static`) or an
   address of the tool (`redirect`).
5. Scan it with the phone: it must open our page.
6. Write down the day, and the end of the trial shown in the account.
7. Take captures of the account (plan and end of the trial) and of the scan.

Then leave the account alone: no upgrade, no change to the code.

## On 20 January 2027

If a trial ends on 20 January or later, scan its code the day after it ends.

1. Scan each PNG with the same phone, in a private window, without being signed in to the tool.
2. Write down what the phone shows:

   | Value         | Meaning                                   |
   | ------------- | ----------------------------------------- |
   | `opens`       | Our page opens directly                   |
   | `screenFirst` | A page or an ad of the tool, then ours    |
   | `toolPage`    | A page of the tool, and ours doesn't open |
   | `nothing`     | An error, or nothing                      |

3. Take a capture. If the result is an error, scan again an hour later and note both.

## Captures

Name them `<name>-<YYYY-MM-DD>-<account or scan>.png`. They can show an email address, an account name
or a logo: keep them **out of the repository** and off the page, and share them on request once
personal details are hidden.

## Publishing

1. Fill in `result` for each tool in `apps/web/content/study/tools.ts`, only with what was seen.
2. Update `STUDY_UPDATED`, and the dates in the texts if a scan was made on another day.
3. The page then loses its "in preparation" note, becomes indexable, and appears in the sitemap, in
   `llms.txt`, on the comparison page, in the "Do QR codes expire?" guide and in the FAQ. Tests check
   that a result is dated after the end of its trial.

## Corrections

A mistake is put right in the data or the texts, and listed in `STUDY_CORRECTIONS` with its date and
what changed, in the nine languages.
