// =========================================================================
// Google & Microsoft OAuth2 / API Key Client Integration
// Supports .env.local (VITE_GOOGLE_CLIENT_ID, VITE_GOOGLE_API_KEY,
// VITE_MICROSOFT_CLIENT_ID, VITE_MICROSOFT_TENANT_ID) as well as
// runtime keys saved in localStorage via the Login OAuth Settings modal.
// =========================================================================

const STORAGE_KEY = 'skillmatch_oauth_config';

export function getOAuthConfig() {
  let stored = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch {
    // Ignore storage errors
  }

  return {
    googleClientId:
      (stored.googleClientId || import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim(),
    googleApiKey:
      (stored.googleApiKey || import.meta.env.VITE_GOOGLE_API_KEY || '').trim(),
    microsoftClientId:
      (stored.microsoftClientId || import.meta.env.VITE_MICROSOFT_CLIENT_ID || '').trim(),
    microsoftTenantId:
      (stored.microsoftTenantId || import.meta.env.VITE_MICROSOFT_TENANT_ID || 'common').trim() ||
      'common',
  };
}

export function saveOAuthConfig(nextConfig) {
  const current = getOAuthConfig();
  const merged = {
    googleClientId: (nextConfig.googleClientId ?? current.googleClientId).trim(),
    googleApiKey: (nextConfig.googleApiKey ?? current.googleApiKey).trim(),
    microsoftClientId: (nextConfig.microsoftClientId ?? current.microsoftClientId).trim(),
    microsoftTenantId:
      (nextConfig.microsoftTenantId ?? current.microsoftTenantId).trim() || 'common',
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors
  }
  return merged;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
}

export async function signInWithGoogleOAuth() {
  const { googleClientId } = getOAuthConfig();
  if (!googleClientId) {
    throw new Error('MISSING_GOOGLE_CLIENT_ID');
  }

  await loadScript('https://accounts.google.com/gsi/client');

  if (!window.google?.accounts?.oauth2) {
    throw new Error('Google Identity Services failed to initialize.');
  }

  const tokenResponse = await new Promise((resolve, reject) => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: googleClientId,
      scope: 'openid email profile',
      callback: (resp) => {
        if (resp.error) {
          reject(new Error(resp.error_description || resp.error));
          return;
        }
        resolve(resp);
      },
      error_callback: (err) => {
        reject(new Error(err?.message || 'Google sign-in popup was closed or blocked.'));
      },
    });
    tokenClient.requestAccessToken({ prompt: 'select_account' });
  });

  const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
  });
  if (!userRes.ok) {
    throw new Error('Failed to fetch Google user profile.');
  }
  const profile = await userRes.json();

  return {
    provider: 'google',
    id: `google-${profile.sub}`,
    email: profile.email,
    name: profile.name || profile.email?.split('@')[0] || 'Google User',
    avatar: profile.picture || undefined,
    accessToken: tokenResponse.access_token,
  };
}

export async function signInWithMicrosoftOAuth() {
  const { microsoftClientId, microsoftTenantId } = getOAuthConfig();
  if (!microsoftClientId) {
    throw new Error('MISSING_MICROSOFT_CLIENT_ID');
  }

  const redirectUri = window.location.origin;
  const state = Math.random().toString(36).slice(2);
  const authUrl = new URL(
    `https://login.microsoftonline.com/${encodeURIComponent(microsoftTenantId)}/oauth2/v2.0/authorize`
  );
  authUrl.searchParams.set('client_id', microsoftClientId);
  authUrl.searchParams.set('response_type', 'token');
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('scope', 'openid profile email User.Read');
  authUrl.searchParams.set('response_mode', 'fragment');
  authUrl.searchParams.set('prompt', 'select_account');
  authUrl.searchParams.set('state', state);

  const width = 500;
  const height = 640;
  const left = window.screenX + Math.max(0, (window.outerWidth - width) / 2);
  const top = window.screenY + Math.max(0, (window.outerHeight - height) / 2);

  const popup = window.open(
    authUrl.toString(),
    'skillmatch_microsoft_oauth',
    `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
  );

  if (!popup) {
    throw new Error('Microsoft sign-in popup was blocked by your browser.');
  }

  const accessToken = await new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      window.clearInterval(poll);
      try {
        popup.close();
      } catch {
        // Ignore
      }
      reject(new Error('Microsoft sign-in timed out.'));
    }, 120000);

    const poll = window.setInterval(() => {
      if (popup.closed) {
        window.clearInterval(poll);
        window.clearTimeout(timeout);
        reject(new Error('Microsoft sign-in window was closed.'));
        return;
      }

      try {
        const href = popup.location.href;
        if (href && href.startsWith(redirectUri)) {
          const hash = popup.location.hash.replace(/^#/, '');
          const params = new URLSearchParams(hash);
          const err = params.get('error_description') || params.get('error');
          const token = params.get('access_token');

          window.clearInterval(poll);
          window.clearTimeout(timeout);
          popup.close();

          if (err) {
            reject(new Error(err));
          } else if (token) {
            resolve(token);
          } else {
            reject(new Error('No access token returned by Microsoft.'));
          }
        }
      } catch {
        // Cross-origin while on login.microsoftonline.com — keep polling
      }
    }, 300);
  });

  const graphRes = await fetch('https://graph.microsoft.com/v1.0/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!graphRes.ok) {
    throw new Error('Failed to fetch Microsoft user profile.');
  }
  const profile = await graphRes.json();
  const email = profile.mail || profile.userPrincipalName || '';

  return {
    provider: 'microsoft',
    id: `ms-${profile.id}`,
    email,
    name: profile.displayName || email.split('@')[0] || 'Microsoft User',
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.displayName || email)}`,
    accessToken,
  };
}
