import { useEffect, useState, useCallback } from 'react';

/**
 * Small localStorage-backed helpers for UI features the current backend has no
 * fields for yet: bookmarking a problem, marking it "to revisit", and linking a
 * generic Note to a specific problem. These are client-side only — they won't
 * sync across devices until the backend grows the matching columns/endpoints.
 */

export function useLocalSet(key) {
  const [set, setSet] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      setSet(new Set(raw ? JSON.parse(raw) : []));
    } catch {
      setSet(new Set());
    }
  }, [key]);

  const toggle = useCallback((id) => {
    setSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(key, JSON.stringify([...next]));
      return next;
    });
  }, [key]);

  return [set, toggle];
}

export function useLocalMap(key) {
  const [map, setMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      setMap(JSON.parse(localStorage.getItem(key)) || {});
    } catch {
      setMap({});
    }
  }, [key]);

  const set = useCallback((id, value) => {
    setMap((prev) => {
      const next = { ...prev, [id]: value };
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  const remove = useCallback((id) => {
    setMap((prev) => {
      const next = { ...prev };
      delete next[id];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  return [map, set, remove];
}
