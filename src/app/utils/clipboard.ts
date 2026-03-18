/**
 * Safe clipboard utility that works in all contexts
 * Falls back to legacy method if Clipboard API is blocked
 */

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    // Try modern Clipboard API first (only in secure contexts)
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    // Fallback to legacy method
    return copyToClipboardLegacy(text);
  } catch (err) {
    // If modern API fails, always try legacy as fallback
    return copyToClipboardLegacy(text);
  }
}

function copyToClipboardLegacy(text: string): boolean {
  try {
    // Create temporary textarea
    const textarea = document.createElement('textarea');
    textarea.value = text;
    
    // Make it invisible but accessible
    textarea.style.position = 'fixed';
    textarea.style.left = '-999999px';
    textarea.style.top = '-999999px';
    textarea.style.opacity = '0';
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-hidden', 'true');
    textarea.setAttribute('tabindex', '-1');
    
    document.body.appendChild(textarea);
    
    // Focus and select
    textarea.focus();
    textarea.select();
    
    // For iOS compatibility
    textarea.setSelectionRange(0, text.length);
    
    // Try to copy
    let successful = false;
    try {
      successful = document.execCommand('copy');
    } catch (err) {
      console.error('execCommand failed:', err);
      successful = false;
    }
    
    // Clean up
    document.body.removeChild(textarea);
    
    return successful;
  } catch (err) {
    console.error('Legacy clipboard copy failed:', err);
    return false;
  }
}