'use client';

import { DARK_THEME, LIGHT_THEME } from '@/constants';
import React, { useEffect, useState } from 'react';
import { MdOutlineLightMode } from 'react-icons/md';
import { MdOutlineDarkMode } from 'react-icons/md';

const getPrefersDarkMode = () => {
  if (typeof window === 'undefined') {
    return false;
  }
  return (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
};

// "Alternate" is the theme the system does not prefer. With nothing stored the system
// preference stands, and globals.css applies that one without any help from here.
const alternateThemeInUse = () => {
  const fromLocalStorage = localStorage.getItem('saldoAlternateTheme');
  return fromLocalStorage ? (JSON.parse(fromLocalStorage) as boolean) : false;
};
export default function ThemeSwitcher({ className }: { className: string }) {
  const [mounted, setMounted] = useState<boolean>();
  // effects run only client-side
  // so we can detect when the component is hydrated/mounted
  // @see https://react.dev/reference/react/useEffect
  useEffect(() => {
    setMounted(true);
  }, []);
  const [alternateTheme, setAlternateTheme] = useState(false);

  if (!mounted) {
    return <label className={`${className} loading loading-spinner`}></label>;
  }

  const themeToSwitchTo = getPrefersDarkMode() ? LIGHT_THEME : DARK_THEME;
  const initTheme = alternateThemeInUse();
  if (alternateTheme !== initTheme) {
    setAlternateTheme(initTheme);
  }

  return (
    <label
      title="Light/dark mode"
      className="swap swap-rotate"
      suppressHydrationWarning
    >
      {/* this hidden checkbox controls the state */}
      <input
        type="checkbox"
        className="theme-controller"
        checked={initTheme}
        value={themeToSwitchTo}
        onChange={() => {
          localStorage.setItem(
            'saldoAlternateTheme',
            JSON.stringify(!alternateTheme),
          );
          setAlternateTheme(!alternateTheme);
        }}
      />
      {themeToSwitchTo === LIGHT_THEME ? (
        <>
          <MdOutlineLightMode className={`${className} swap-on`} />
          <MdOutlineDarkMode className={`${className} swap-off`} />
        </>
      ) : (
        <>
          <MdOutlineLightMode className={`${className} swap-off`} />
          <MdOutlineDarkMode className={`${className} swap-on`} />
        </>
      )}
    </label>
  );
}
