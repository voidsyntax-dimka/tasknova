(() => {
  'use strict';
  const config = window.TASKNOVA_CONFIG || {};
  const hasConfig = typeof config.supabaseUrl === 'string'
    && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.supabaseUrl.trim())
    && typeof config.supabasePublishableKey === 'string'
    && config.supabasePublishableKey.trim().length > 10;
  const sdkReady = Boolean(window.supabase && typeof window.supabase.createClient === 'function');
  window.tasknovaSupabase = hasConfig && sdkReady
    ? window.supabase.createClient(config.supabaseUrl.trim(), config.supabasePublishableKey.trim())
    : null;
  window.tasknovaSupabaseConfigured = Boolean(window.tasknovaSupabase);
})();
