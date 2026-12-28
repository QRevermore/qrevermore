/** What a tool says on its own site about its dynamic codes once the trial is over. */
export type Says = 'stops' | 'screen' | 'limited' | 'twoWithAds';
/** What the code holds: our address itself, or an address of the tool that redirects to it. */
export type Kind = 'static' | 'redirect';
/** What a phone shows after the scan. */
export type Outcome = 'opens' | 'screenFirst' | 'toolPage' | 'nothing';

/** What was seen. Written down on the day, never filled in from what the tool says. */
export interface Observation {
  /** The day the code was made. */
  created: string;
  kind: Kind;
  /** The end of the trial shown in the account. */
  trialEnd: string;
  /** The day it was scanned again, after `trialEnd`. */
  scanned: string;
  outcome: Outcome;
}

export interface StudyTool {
  id: string;
  name: string;
  trialDays: number;
  /** The tool's own pages: no card or no automatic charge, trial length, end of the trial. */
  sources: readonly string[];
  /** When those pages were last read. */
  checked: string;
  says: Says;
  /** Null until the code has been scanned again. */
  result: Observation | null;
}

/** The study page in one language. */
export interface StudyContent {
  /** Page title, before " | QRevermore": 47 characters at most. */
  title: string;
  /** Meta description: 155 characters at most. */
  description: string;
  h1: string;
  intro: string;
  /** We make QRevermore. */
  disclosure: string;
  /** Shown until every result is in. */
  pending: string;
  chosen: { title: string; paragraphs: string[] };
  method: { title: string; items: string[] };
  results: {
    title: string;
    tool: string;
    trial: string;
    says: string;
    kind: string;
    created: string;
    scanned: string;
    outcome: string;
    /** A result that is not known yet. */
    unknown: string;
    source: string;
    /** With `{date}`. */
    checked: string;
    csv: string;
  };
  limits: { title: string; items: string[] };
  corrections: { title: string; text: string; none: string };
  says: Record<Says, string>;
  kind: Record<Kind, string>;
  outcome: Record<Outcome, string>;
}
