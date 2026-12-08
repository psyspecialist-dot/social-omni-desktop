import { ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n';
import type { ApiState, LicenseStatus } from '@/lib/api';

type Perform = (method: 'POST' | 'DELETE', route: string, body?: unknown) => Promise<ApiState>;

/**
 * PERMANENTLY LICENSED / FREE PERSONAL-USE BUILD.
 *
 * The application is fully unlocked on first launch: there is no key entry, no activation flow,
 * no subscription check and no read-only state. Nothing in this component can block an edit,
 * a settings save or an automation run.
 */
export function licenseNeedsAttention(_l?: LicenseStatus) {
  return false;
}

export default function LicenseSettings({ license }: { license?: LicenseStatus; perform: Perform }) {
  const { t } = useI18n();
  return (
    <section className="setting-card" id="license" aria-label={t('License')} data-testid="section-license">
      <div className="setting-head">
        <div>
          <strong>{t('License')}</strong>
          <p>{t('Licensed permanently for personal use on this device: every feature is unlocked by default. No license key, subscription or online activation is required.')}</p>
        </div>
        <span className="mono-tag" data-testid="status-license">{t('License active · unlocked')}</span>
      </div>
      {license?.licenseId && (
        <p className="heading-sub" data-testid="text-license-id" dir="ltr">{license.licenseId}</p>
      )}
      <p className="heading-sub">
        <ShieldCheck size={12} style={{ verticalAlign: 'middle' }} />{' '}
        {t('Live WhatsApp, Facebook and other browser automations still need the desktop app, because a website cannot open a browser on your computer.')}
      </p>
    </section>
  );
}

/** The inactive-licence banner no longer exists: the licence is always active. */
export function LicenseNotice(_props: { license?: LicenseStatus }) {
  return null;
}
