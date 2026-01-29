'use client';

import { useState, useEffect, useMemo } from 'react';
import styles from './page.module.css';

const TOTAL_YEARS = 80;
const TOTAL_WEEKS = TOTAL_YEARS * 52;

export default function Home() {
  const [birthDate, setBirthDate] = useState<string>('');
  const [isLivedSet, setIsLivedSet] = useState(false);
  const [weeksLived, setWeeksLived] = useState(0);

  useEffect(() => {
    // Check if birthDate is already in localStorage
    const savedDate = localStorage.getItem('lifetimer_dob');
    if (savedDate) {
      setBirthDate(savedDate);
      calculateWeeks(savedDate);
      setIsLivedSet(true);
    }
  }, []);

  const calculateWeeks = (dateStr: string) => {
    const birth = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - birth.getTime());
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    setWeeksLived(diffWeeks);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (birthDate) {
      localStorage.setItem('lifetimer_dob', birthDate);
      calculateWeeks(birthDate);
      setIsLivedSet(true);
    }
  };

  const handleReset = () => {
    localStorage.removeItem('lifetimer_dob');
    setBirthDate('');
    setIsLivedSet(false);
    setWeeksLived(0);
  };

  const stats = useMemo(() => {
    const percentage = Math.min((weeksLived / TOTAL_WEEKS) * 100, 100);
    const remaining = Math.max(TOTAL_WEEKS - weeksLived, 0);
    const years = Math.floor(weeksLived / 52);
    const extraWeeks = weeksLived % 52;

    return {
      percentage: percentage.toFixed(1),
      remaining,
      years,
      extraWeeks,
      totalDays: weeksLived * 7
    };
  }, [weeksLived]);

  if (!isLivedSet) {
    return (
      <main className={styles.container}>
        <div className="fade-in">
          <h1 className={styles.title}>Lifetimer.</h1>
          <h2 className={styles.koreanTitle}>라이프타이머</h2>
          <p className={styles.subtitle}>A visual perspective on your time.</p>

          <form onSubmit={handleStart} className={styles.form}>
            <label htmlFor="birthdate" className={styles.label}>When were you born?</label>
            <input
              id="birthdate"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              required
              className={styles.datePicker}
            />
            <button type="submit">Begin your reflection</button>
          </form>

          <footer className={styles.footer}>
            Inspired by minimalist functionalism. Good design is as little design as possible.
          </footer>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.dashboard}>
      <div className={`${styles.header} fade-in`}>
        <div className={styles.headerTop}>
          <h1>Lifetimer.</h1>
          <button onClick={handleReset} className={styles.resetBtn}>Reset date</button>
        </div>
        <p className={styles.statsSummary}>
          You have lived for {weeksLived.toLocaleString()} weeks.
          That's approximately {stats.years} years and {stats.extraWeeks} weeks.
        </p>
      </div>

      <div className={`${styles.statsGrid} fade-in`}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Percentage of life passed</span>
          <span className={styles.statValue}>{stats.percentage}%</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Remaining weeks (est. 80y)</span>
          <span className={styles.statValue}>{stats.remaining.toLocaleString()}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total days on earth</span>
          <span className={styles.statValue}>{stats.totalDays.toLocaleString()}</span>
        </div>
      </div>

      <div className={`${styles.gridContainer} fade-in`}>
        <p className={styles.gridLegend}>Each square represents one week of an 80-year life.</p>
        <div className={styles.lifeGrid}>
          {Array.from({ length: TOTAL_WEEKS }).map((_, i) => (
            <div
              key={i}
              className={`${styles.week} ${i < weeksLived ? styles.lived : styles.remaining}`}
              title={`Week ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className={styles.reflectionSection}>
        <p>Time is the most precious resource we possess. Use it wisely, thoughtfully, and with purpose.</p>
      </div>
    </main>
  );
}
