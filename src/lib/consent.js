export const CONSENT_VERSION='2026-12-05';
const KEY='vg-analytics-consent';
export function getConsent(){try{const value=JSON.parse(localStorage.getItem(KEY)||'null');return value?.version===CONSENT_VERSION&&['accepted','rejected'].includes(value.choice)?value.choice:'unset'}catch{return 'unset'}}
export function setConsent(choice){if(!['accepted','rejected'].includes(choice))return;try{localStorage.setItem(KEY,JSON.stringify({choice,version:CONSENT_VERSION,updatedAt:new Date().toISOString()}))}catch{}}
