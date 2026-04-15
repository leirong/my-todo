/** 页面壳：Header + 居中限宽主内容区 */
import type { ReactNode } from 'react';
import { Header } from '../Header/Header';
import styles from './Layout.module.scss';

interface LayoutProps {
  /** 主内容区子元素 */
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
