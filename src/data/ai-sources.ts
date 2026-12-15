/**
 * AI assistants that send people to the site. A visit counts as coming from one of
 * these when the referrer host, or the utm_source / ref query parameter, matches a domain.
 * Add new assistants here; the label becomes the event name in GoatCounter ("ai/<label>").
 */
export const aiSources: Record<string, string> = {
  'chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'openai.com': 'chatgpt',
  'perplexity.ai': 'perplexity',
  'claude.ai': 'claude',
  'gemini.google.com': 'gemini',
  'bard.google.com': 'gemini',
  'copilot.microsoft.com': 'copilot',
  'chat.deepseek.com': 'deepseek',
  'deepseek.com': 'deepseek',
  'chat.mistral.ai': 'mistral',
  'grok.com': 'grok',
  'meta.ai': 'meta-ai',
  'you.com': 'you',
  'phind.com': 'phind',
  'kagi.com': 'kagi',
};
