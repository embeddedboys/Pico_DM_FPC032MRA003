import React, {useRef, useState} from 'react';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './styles.module.css';

let pagefindAssets;

function loadPagefind(bundlePath) {
  if (!pagefindAssets) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = `${bundlePath}pagefind-component-ui.css`;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = `${bundlePath}pagefind-component-ui.js`;
    pagefindAssets = Promise.all([stylesheet, script].map((element) => new Promise((resolve, reject) => {
      element.onload = resolve;
      element.onerror = reject;
      document.head.append(element);
    })));
  }
  return pagefindAssets;
}

export default function SearchBar() {
  const {siteConfig} = useDocusaurusContext();
  const {colorMode} = useColorMode();
  const modal = useRef(null);
  const [status, setStatus] = useState('idle');
  const label = translate({id: 'fpc.search.label', message: '搜索文档'});
  const baseUrl = siteConfig.customFields.searchBaseUrl;
  const bundlePath = `${baseUrl}pagefind/`;

  // Docusaurus generates no index in its live-reload server.
  if (process.env.NODE_ENV === 'development') {
    return null;
  }

  async function openSearch(event) {
    if (status === 'loading') {
      return;
    }
    event.currentTarget.focus();
    setStatus('loading');
    try {
      await loadPagefind(bundlePath);
      modal.current?.open();
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  const messages = {
    loading: translate({id: 'fpc.search.loading', message: '正在加载搜索…'}),
    error: translate({id: 'fpc.search.error', message: '搜索加载失败，请刷新页面。'}),
  };

  return (
    <div className={styles.search}>
      <button
        type="button"
        className={styles.button}
        onClick={openSearch}
        aria-label={label}
        aria-haspopup="dialog"
        aria-busy={status === 'loading'}>
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <span className={styles.label}>{label}</span>
      </button>
      <span className={styles.status} role="status">{messages[status]}</span>
      <pagefind-config base-url={baseUrl} bundle-path={bundlePath} />
      <pagefind-modal ref={modal} data-pf-theme={colorMode} />
    </div>
  );
}
