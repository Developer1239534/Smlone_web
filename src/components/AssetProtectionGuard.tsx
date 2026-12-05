'use client';

import * as React from 'react';

/**
 * Prevents casual right-click "Save image as...", drag-to-save, and mobile
 * long-press callouts on visual assets (photos, illustrations, and logos)
 * while preserving normal interaction for text, buttons, links, and maps.
 */
export function AssetProtectionGuard() {
  React.useEffect(() => {
    const isProtectedTarget = (event: MouseEvent | DragEvent) => {
      const target = event.target as Element | null;
      if (!target) return false;

      if (
        target.tagName === 'IMG' ||
        target.closest('[data-protected-asset]') ||
        (target.closest('svg') && !target.closest('a, button'))
      ) {
        return true;
      }

      if ('clientX' in event && typeof document.elementsFromPoint === 'function') {
        const stack = document.elementsFromPoint(event.clientX, event.clientY);
        return stack.some(
          (el) =>
            el.tagName === 'IMG' || el.hasAttribute('data-protected-asset'),
        );
      }

      return false;
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isProtectedTarget(e)) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      if (isProtectedTarget(e)) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, {
      capture: true,
    });
    document.addEventListener('dragstart', handleDragStart, {
      capture: true,
    });

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, {
        capture: true,
      });
      document.removeEventListener('dragstart', handleDragStart, {
        capture: true,
      });
    };
  }, []);

  return null;
}
