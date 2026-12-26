import { useEffect, useRef } from 'react';

const TEXT_FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

function isUndoShortcut(event: KeyboardEvent) {
  // 한글 입력 상태에서는 key가 'ㅋ'로 오므로 자판 위치(code)로 본다
  return event.code === 'KeyZ' && (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey;
}

function isInTextField(event: KeyboardEvent) {
  return event.target instanceof Element && event.target.closest(TEXT_FIELD_SELECTOR) !== null;
}

/** ⌘Z·Ctrl+Z로 되돌린다. 글자를 쓰는 중이면 입력 칸의 되돌리기에 맡긴다 */
function useUndoShortcut(onUndo: () => void, enabled = true) {
  const onUndoRef = useRef(onUndo);
  onUndoRef.current = onUndo;

  useEffect(() => {
    if (!enabled) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isUndoShortcut(event) || isInTextField(event)) return;

      event.preventDefault();
      onUndoRef.current();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);
}

export default useUndoShortcut;
