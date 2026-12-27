/** The image decoders, away from the page: a phone photo takes a second or two. */
import { serve } from '@imgalchemy/core/worker';
import { heic } from '@imgalchemy/heic/worker';

serve({ plugins: [heic] });
