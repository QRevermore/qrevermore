import { STUDY_TOOLS, studyCsv } from '@/content/study/index.ts';

export const dynamic = 'force-static';

/** The raw results of the study on trial codes. */
export function GET() {
  return new Response(studyCsv(STUDY_TOOLS), {
    headers: { 'content-type': 'text/csv; charset=utf-8' },
  });
}
