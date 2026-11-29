import { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { DEFAULT_PREFS, prefsFromUser, prefsToUserPatch } from '@/lib/notifications';

export default function useNotificationPrefs() {
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    base44.auth
      .me()
      .then((account) => {
        setUser(account);
        setPrefs(prefsFromUser(account));
      })
      .catch(() => setPrefs(DEFAULT_PREFS))
      .finally(() => setReady(true));
  }, []);

  const save = useCallback(async (next) => {
    let previous;
    setPrefs((current) => {
      previous = current;
      return next;
    });
    try {
      await base44.auth.updateMe(prefsToUserPatch(next));
    } catch (err) {
      // Keep the screen truthful: a failed save must not look like it stuck.
      if (previous) setPrefs(previous);
      throw err;
    }
  }, []);

  return { prefs, user, ready, save };
}