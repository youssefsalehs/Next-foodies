import Link from 'next/link';
import React from 'react';
import styles from './main-header.module.css';
import LogoImg from '@/assets/logo.png';
import Image from 'next/image';
import MainHeaderBackground from './main-header-background';

import NavLink from './navlink';
export default function Header() {
  return (
    <>
      <MainHeaderBackground />
      <header className={styles.header}>
        <Link href={'/'} className={styles.logo}>
          <Image
            src={LogoImg.src}
            width={200}
            height={200}
            alt='a plate with food on it'
            priority
          />
          Foodie
        </Link>
        <nav className={styles.nav}>
          <ul>
            <li>
              <NavLink href='/meals'>Meals</NavLink>
            </li>

            <li>
              <NavLink href='/community'>comunity</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
