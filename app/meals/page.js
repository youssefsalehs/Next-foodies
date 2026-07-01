import MealsGrid from '@/components/meals/meals-grid';
import { getMeals } from '@/lib/meals';
import Link from 'next/link';
import { Suspense } from 'react';
import MealsLoading from '../loading';
import styles from './page.module.css';

export const metadata = {
  title: 'All meals',
  description: 'Delicious meals, shared by a food-loving community.',
};

async function Meals(params) {
  const meals = await getMeals();
  return <MealsGrid meals={meals} />;
}
export default async function MealsPage() {
  return (
    <>
      <header className={styles.header}>
        <h1>
          Delicious meals, created by{' '}
          <span className={styles.highlight}>you</span>
        </h1>
        <p>
          choose your favorite recipe and cook it yourself. it&aposs easy and
          fun!
        </p>
        <p className={styles.cta}>
          <Link href={'/meals/share'}>Share your favourite</Link>
        </p>
      </header>
      <main className={styles.main}>
        <Suspense fallback={<MealsLoading />}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
