import { describe, expect, it } from 'vitest';
import { redactHref } from '../lib/telemetry/redact-href';

describe('redactHref', () => {
  it('drops the query so a prefilled email never reaches click records', () => {
    expect(redactHref('https://calendly.com/x/30min?email=a%40b.com')).toBe(
      'https://calendly.com/x/30min'
    );
  });

  it('drops fragments and keeps plain paths as they are', () => {
    expect(redactHref('/#how-we-work')).toBe('/');
    expect(redactHref('/work/bangaru-vakili')).toBe('/work/bangaru-vakili');
  });
});
