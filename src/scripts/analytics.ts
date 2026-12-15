// GoatCounter already records every pageview with its referrer. On top of that, a visit
// that arrives from an AI assistant is counted once more as an event ("ai/<label>"),
// so those visits show up as their own group in the dashboard. Assistants often drop
// the referrer but add ?utm_source=<domain>, so both are checked.
import { aiSources } from '../data/ai-sources';

function labelFor(value: string | null): string | undefined {
  if (!value) return undefined;
  let host = value.toLowerCase();
  try {
    host = new URL(host.includes('://') ? host : `https://${host}`).hostname;
  } catch {
    return undefined;
  }
  host = host.replace(/^www\./, '');
  const domain = Object.keys(aiSources).find((d) => host === d || host.endsWith(`.${d}`));
  return domain ? aiSources[domain] : undefined;
}

function aiSource(): string | undefined {
  const params = new URLSearchParams(location.search);
  return labelFor(document.referrer) ?? labelFor(params.get('utm_source')) ?? labelFor(params.get('ref'));
}

const enabled = document.querySelector('script[data-goatcounter]') !== null;
const source = enabled ? aiSource() : undefined;
if (source) {
  // count.js is loaded async; async scripts finish before the window load event.
  const send = () =>
    window.goatcounter?.count({ path: `ai/${source}`, title: `AI referral: ${source}`, event: true });
  if (document.readyState === 'complete') send();
  else window.addEventListener('load', send, { once: true });
}
