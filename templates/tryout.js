// ============================================================
// KLY. studio · 試用頁共用邏輯
// 防複製、浮水印、即時編輯
// ============================================================

(function() {
  'use strict';

  // ==========================================================
  // 浮水印網格產生
  // ==========================================================
  const wmGrid = document.getElementById('wm-grid');
  if (wmGrid) {
    const wmTexts = ['KLY. STUDIO', '柯研所', 'PROTECTED', 'PREVIEW', 'KLY. STUDIO', 'DO NOT COPY', '柯研所', 'KLY · 2026'];
    for (let i = 0; i < 80; i++) {
      const span = document.createElement('span');
      span.textContent = wmTexts[i % wmTexts.length];
      wmGrid.appendChild(span);
    }
  }

  // ==========================================================
  // 即時編輯邏輯(由各模板頁面註冊欄位)
  // ==========================================================
  window.KLYRegisterFields = function(fields, defaults) {
    function updatePreview(field) {
      const input = document.getElementById(field.id);
      const preview = document.getElementById(field.preview);
      const counter = document.getElementById(field.count);
      if (!input || !preview) return;

      const val = input.value || ' ';
      preview.textContent = val;

      if (counter) {
        const len = input.value.length;
        counter.textContent = `${len} / ${field.max}`;
        counter.classList.toggle('warn', len >= field.max - 2);
      }

      // 自訂回呼(例如價格留空時隱藏整塊)
      if (typeof field.onChange === 'function') {
        field.onChange(input.value);
      }
    }

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      if (input) {
        input.addEventListener('input', () => updatePreview(f));
        updatePreview(f);
      }
    });

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn && defaults) {
      resetBtn.addEventListener('click', () => {
        Object.keys(defaults).forEach(key => {
          const input = document.getElementById(key);
          if (input) {
            input.value = defaults[key];
            const field = fields.find(f => f.id === key);
            if (field) updatePreview(field);
          }
        });
      });
    }
  };

  // ==========================================================
  // 防複製機制
  // ==========================================================

  // 1. 防右鍵
  document.addEventListener('contextmenu', e => {
    if (e.target.closest('.editor-panel')) return;
    e.preventDefault();
    return false;
  });

  // 2. 防拖曳
  document.addEventListener('dragstart', e => {
    if (e.target.closest('.editor-panel')) return;
    e.preventDefault();
    return false;
  });

  // 3. 防選取
  document.addEventListener('selectstart', e => {
    if (e.target.closest('.editor-panel')) return;
    e.preventDefault();
    return false;
  });

  // 4. 防鍵盤快捷鍵
  document.addEventListener('keydown', e => {
    if (e.target.closest('.editor-panel')) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const blocked = [
      ctrl && e.key === 's', ctrl && e.key === 'u', ctrl && e.key === 'p',
      ctrl && e.shiftKey && (e.key === 'i' || e.key === 'I' || e.key === 'j' || e.key === 'J' || e.key === 'c' || e.key === 'C'),
      e.key === 'F12', e.key === 'PrintScreen'
    ];
    if (blocked.some(Boolean)) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'PrintScreen' && navigator.clipboard) {
        navigator.clipboard.writeText('KLY. studio · Protected Preview · Do Not Copy').catch(() => {});
      }
      return false;
    }
  });

  // 5. 偵測 DevTools
  const warnBox = document.getElementById('devtools-warn');
  if (warnBox) {
    let devtoolsOpen = false;
    setInterval(() => {
      const isOpen = (window.outerWidth - window.innerWidth) > 160 || (window.outerHeight - window.innerHeight) > 160;
      if (isOpen && !devtoolsOpen) {
        devtoolsOpen = true;
        warnBox.classList.add('show');
      } else if (!isOpen && devtoolsOpen) {
        devtoolsOpen = false;
        warnBox.classList.remove('show');
      }
    }, 800);
  }

  // 6. 失焦模糊預覽
  const stage = document.getElementById('preview-stage');
  if (stage) {
    window.addEventListener('blur', () => stage.style.filter = 'blur(20px)');
    window.addEventListener('focus', () => stage.style.filter = '');
  }

  // 7. 複製攔截
  document.addEventListener('copy', e => {
    if (e.target.closest('.editor-panel')) return;
    e.preventDefault();
    if (e.clipboardData) {
      e.clipboardData.setData('text/plain', 'KLY. studio · Protected Preview · Do Not Copy');
    }
  });

  // 8. Console 警告
  console.log('%cKLY. studio · Protected Preview', 'font-family: serif; font-size: 24px; color: #8b2e1f; font-style: italic;');
  console.log('%c本頁面為受保護的試用預覽,所有內容版權歸 KLY. studio 柯研所所有。', 'font-size: 12px; color: #6b665e;');
})();
