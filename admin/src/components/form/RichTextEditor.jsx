import React, { useRef, useState, useEffect } from 'react';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  Link as LinkIcon,
  Code,
  Eye,
  Undo,
  Redo,
} from 'lucide-react';

export default function RichTextEditor({
  label = 'Content Body',
  value = '',
  onChange,
  error = null,
  required = false,
  helpText = 'Format content using semantic headings, lists, quotes, and links.',
}) {
  const editorRef = useRef(null);
  const [isRawHtml, setIsRawHtml] = useState(false);
  const [rawText, setRawText] = useState(value || '');

  // Keep internal state in sync with external value
  useEffect(() => {
    if (!isRawHtml && editorRef.current && editorRef.current.innerHTML !== (value || '')) {
      editorRef.current.innerHTML = value || '';
    }
    setRawText(value || '');
  }, [value, isRawHtml]);

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      setRawText(html);
      onChange(html);
    }
  };

  const executeCommand = (command, val = null) => {
    if (isRawHtml) return;
    document.execCommand(command, false, val);
    handleInput();
  };

  const handleInsertLink = () => {
    if (isRawHtml) return;
    const url = prompt('Enter link URL (e.g. https://... or /about):');
    if (url) {
      executeCommand('createLink', url);
    }
  };

  const toggleRawHtml = () => {
    if (isRawHtml) {
      // Switching from raw HTML to Visual
      onChange(rawText);
      setIsRawHtml(false);
    } else {
      // Switching to Raw HTML
      setIsRawHtml(true);
    }
  };

  const handleRawChange = (e) => {
    setRawText(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="ag-form-group">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
        <label className={`ag-label ${required ? 'ag-label-required' : ''}`}>
          {label}
        </label>
        <button
          type="button"
          onClick={toggleRawHtml}
          className="ag-btn-ghost"
          style={{ fontSize: '0.75rem', padding: '2px 8px', display: 'flex', alignItems: 'center', gap: 4 }}
        >
          {isRawHtml ? <Eye size={13} /> : <Code size={13} />}
          {isRawHtml ? 'Visual Editor' : 'Edit HTML Source'}
        </button>
      </div>

      <div style={{
        border: '1px solid',
        borderColor: error ? '#ef4444' : 'var(--ag-border)',
        borderRadius: 'var(--ag-radius-sm)',
        backgroundColor: 'var(--ag-bg-surface-elevated)',
        overflow: 'hidden',
      }}>
        {/* Toolbar */}
        {!isRawHtml && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            padding: '0.4rem 0.5rem',
            backgroundColor: '#121c1a',
            borderBottom: '1px solid var(--ag-border)',
          }}>
            <button
              type="button"
              onClick={() => executeCommand('bold')}
              title="Bold (Ctrl+B)"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Bold size={15} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand('italic')}
              title="Italic (Ctrl+I)"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Italic size={15} />
            </button>

            <span style={{ width: 1, height: 18, backgroundColor: 'var(--ag-border)', margin: '0 4px' }} />

            <button
              type="button"
              onClick={() => executeCommand('formatBlock', '<h2>')}
              title="Heading 2"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Heading2 size={15} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand('formatBlock', '<h3>')}
              title="Heading 3"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Heading3 size={15} />
            </button>

            <span style={{ width: 1, height: 18, backgroundColor: 'var(--ag-border)', margin: '0 4px' }} />

            <button
              type="button"
              onClick={() => executeCommand('insertUnorderedList')}
              title="Bullet List"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <List size={15} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand('insertOrderedList')}
              title="Numbered List"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <ListOrdered size={15} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand('formatBlock', '<blockquote>')}
              title="Quote"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Quote size={15} />
            </button>

            <span style={{ width: 1, height: 18, backgroundColor: 'var(--ag-border)', margin: '0 4px' }} />

            <button
              type="button"
              onClick={handleInsertLink}
              title="Insert Link"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <LinkIcon size={15} />
            </button>

            <span style={{ width: 1, height: 18, backgroundColor: 'var(--ag-border)', margin: '0 4px' }} />

            <button
              type="button"
              onClick={() => executeCommand('undo')}
              title="Undo"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Undo size={15} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand('redo')}
              title="Redo"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
            >
              <Redo size={15} />
            </button>
          </div>
        )}

        {/* Visual ContentEditable Area vs Raw Source */}
        {isRawHtml ? (
          <textarea
            value={rawText}
            onChange={handleRawChange}
            rows={14}
            className="ag-mono"
            style={{
              width: '100%',
              padding: '0.85rem 1rem',
              backgroundColor: 'transparent',
              color: '#34d399',
              border: 'none',
              outline: 'none',
              resize: 'vertical',
              lineHeight: 1.6,
            }}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            style={{
              minHeight: 240,
              maxHeight: 520,
              overflowY: 'auto',
              padding: '1rem',
              color: 'var(--ag-text-main)',
              outline: 'none',
              lineHeight: 1.7,
              fontSize: '0.925rem',
            }}
          />
        )}
      </div>

      {error && <span className="ag-field-error">{error}</span>}
      {helpText && !error && <span className="ag-field-help">{helpText}</span>}
    </div>
  );
}
