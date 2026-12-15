'use client';

import { useEffect, useState } from 'react';

// Pages are built ahead of time, so the copyright year is refreshed in the browser.
const BUILD_YEAR = new Date().getFullYear();

export default function Year() {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
