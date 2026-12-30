import { useEffect } from 'react';
import { getScrollBehavior } from '../lib/scroll';

/**
 * Scrolls to and briefly pulses an element by DOM `id` when a deep link activates.
 * Waits until `ready` is true (useful for lazily loaded encyclopedia views & auto-expanded pages).
 */
export function useTargetHighlight(
  targetId: string | undefined,
  nonce: number | undefined,
  ready = true,
): void {
  useEffect(() => {
    if (!targetId || !ready || typeof document === 'undefined') return;

    let pulseTimer: number | null = null;
    let highlightedEl: HTMLElement | null = null;

    let focusRafId: number | null = null;

    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      highlightedEl = el;
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      // Move sequential focus after any modal close focus-restoration frame completes
      focusRafId = window.requestAnimationFrame(() => {
        if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) {
          el.setAttribute('tabindex', '-1');
        }
        el.focus({ preventScroll: true });
      });
      el.classList.remove('fft-target-highlight');
      // Force reflow so consecutive jumps to the same anchor replay the pulse cleanly
      void el.offsetWidth;
      el.classList.add('fft-target-highlight');
      pulseTimer = window.setTimeout(() => {
        el.classList.remove('fft-target-highlight');
      }, 2800);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (focusRafId !== null) {
        window.cancelAnimationFrame(focusRafId);
      }
      if (pulseTimer !== null) {
        window.clearTimeout(pulseTimer);
      }
      if (highlightedEl) {
        highlightedEl.classList.remove('fft-target-highlight');
      }
    };
  }, [targetId, nonce, ready]);
}
