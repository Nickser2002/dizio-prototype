import { fixWidows } from './typography';

/**
 * Общий механизм висячих предлогов: проходит по всем текстовым узлам страницы
 * и ставит неразрывный пробел после коротких слов. Работает и для узлов,
 * которые React добавляет или меняет позже (MutationObserver).
 */
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'NOSCRIPT', 'CODE', 'PRE']);

function fixNode(node) {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName) || parent.isContentEditable) return;
  if (parent.closest('svg')) return;
  const value = node.nodeValue;
  if (!value || !/[\s\u00A0]/.test(value)) return;
  const next = fixWidows(value);
  if (next !== value) node.nodeValue = next;
}

function walk(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    fixNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(fixNode);
}

export function startWidowsObserver() {
  if (typeof document === 'undefined' || !document.body) return;
  walk(document.body);
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'characterData') fixNode(m.target);
      else m.addedNodes.forEach((n) => walk(n));
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}
