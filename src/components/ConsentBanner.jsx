import { useEffect, useState } from 'react';
import { clearConsent, getConsent, notifyConsentChanged, setConsent } from '../lib/consent.js';
export function ConsentBanner() {
  const [choice, setChoice] = useState(getConsent);
  const [details, setDetails] = useState(false);
  useEffect(() => {
    const sync = () => setChoice(getConsent());
    window.addEventListener('vg-consent-change', sync);
    return () => window.removeEventListener('vg-consent-change', sync);
  }, []);
  const choose = value => { setConsent(value); setChoice(getConsent()); notifyConsentChanged(); };
  const reopen = () => { clearConsent(); setChoice('unset'); notifyConsentChanged(); };
  return <>
    {choice === 'unset' && <aside className="consent-banner" aria-label="Analytics privacy choices">
      <div><strong>Privacy choices</strong><p>Optional anonymous analytics help improve this portfolio. Analytics use a random browser identifier and do not store raw IP addresses or use device fingerprinting.</p>
        {details && <p>Accept enables optional page-view analytics; Reject disables it. Activity before consent is never tracked retroactively. You can change your choice later. Consent version: 2026-12-05.</p>}
        <button type="button" className="consent-link" onClick={() => setDetails(v => !v)}>{details ? 'Hide privacy details' : 'Privacy information'}</button>
      </div>
      <div className="consent-actions"><button type="button" className="button button-ghost" onClick={() => choose('rejected')}>Reject analytics</button><button type="button" className="button button-primary" onClick={() => choose('accepted')}>Accept analytics</button></div>
    </aside>}
    {choice !== 'unset' && <button className="privacy-settings" type="button" onClick={reopen}>Privacy settings</button>}
  </>;
}
