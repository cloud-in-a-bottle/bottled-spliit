import { defineConfig } from '@playwright/test'
import upstream from './playwright.config'

/**
 * Cloud in a Bottle: upstream's Playwright config, run against our image.
 *
 * compose.e2e.yaml publishes the image's front door, the auth proxy
 * (openhost/auth_proxy.py), rather than Next.js, which our image binds to
 * loopback. Without the Cloud in a Bottle router in front, nothing stamps the
 * owner header, so the proxy would bounce the suite's group creation to the
 * login page. Send it as the router does for the signed-in owner; the access
 * rules for anonymous visitors are covered by tests/test_access.py.
 */
export default defineConfig(upstream, {
  use: { extraHTTPHeaders: { 'X-OpenHost-Is-Owner': 'true' } },
})
