/* Legal & Ethical Use Only (JUST MADE THIS PROJECT CAUSE I ACTUALLY LIKE RESEARCHING AND READING STUDIES IN MY FREE TIME)

This project is provided for educational and research purposes only. It is intended to be used solely on systems you own or have explicit permission to test.

Any use of this software for illegal activities—including but not limited to unauthorized access, data theft, surveillance, disruption of services, or violation of applicable laws—is strictly prohibited.

The author assumes no responsibility or liability for misuse of this software. Users are solely responsible for ensuring compliance with all local, national, and international laws.

By using this software, you agree to use it responsibly and ethically. */


(function () {
  'use strict';

  const MIRROR = 'https://sci-hub.ru/';

  if (location.hostname !== 'pubmed.ncbi.nlm.nih.gov') return;

  const doi   = document.querySelector('a[data-ga-action="DOI"]')?.textContent?.trim();
  const pmid  = document.querySelector('strong.current-id')?.textContent?.trim();
  const title = document.querySelector('.heading-title')?.textContent?.trim();

  const query = doi || pmid || title;
  if (!query || !title) return;

  const btn = document.createElement('button');
  btn.textContent = 'Open in Sci‑Hub';
  Object.assign(btn.style, {
    margin: '10px 0',
    padding: '6px 12px',
    background: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  });

  btn.onclick = () => GM_openInTab(MIRROR + encodeURIComponent(query), { active: true });

  title.parentNode.insertBefore(btn, title.nextSibling);
})();
