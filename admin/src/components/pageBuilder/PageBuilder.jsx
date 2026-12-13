import React, { useState } from 'react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import ConfirmDialog from '../common/ConfirmDialog';
import BlockEditorModal from './BlockEditorModal';
import PublicPageRenderer from './PublicPageRenderer';
import {
  Plus,
  ArrowUp,
  ArrowDown,
  Edit2,
  Trash2,
  Eye,
  Layers,
  Sparkles,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

export default function PageBuilder({
  page,
  blocks = [],
  onBlocksChange,
}) {
  const [activeTab, setActiveTab] = useState('blocks'); // 'blocks' | 'preview'
  const [editingBlock, setEditingBlock] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [blockToDelete, setBlockToDelete] = useState(null);

  const handleMove = (index, direction) => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= blocks.length) return;

    const copy = [...blocks];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    // Recalculate sort_order
    const updated = copy.map((b, i) => ({ ...b, sort_order: i + 1 }));
    onBlocksChange(updated);
  };

  const handleToggleActive = (index) => {
    const copy = [...blocks];
    copy[index].is_active = copy[index].is_active === 0 ? 1 : 0;
    onBlocksChange(copy);
  };

  const handleSaveBlock = (savedBlock) => {
    let updated;
    const exists = blocks.findIndex((b) => (b.id && b.id === savedBlock.id) || (b.block_key === savedBlock.block_key));
    if (exists >= 0) {
      updated = [...blocks];
      updated[exists] = savedBlock;
    } else {
      updated = [...blocks, { ...savedBlock, sort_order: blocks.length + 1 }];
    }
    // Re-sort
    updated.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    onBlocksChange(updated);
  };

  const handleDeleteConfirm = () => {
    if (!blockToDelete) return;
    const updated = blocks.filter((b) => b !== blockToDelete);
    onBlocksChange(updated);
    setBlockToDelete(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Tab Switcher & Add Button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        padding: '0.5rem 0',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => setActiveTab('blocks')}
            className={`ag-btn ${activeTab === 'blocks' ? 'ag-btn-primary' : 'ag-btn-secondary'} ag-btn-sm`}
          >
            <Layers size={15} />
            <span>Block Structure ({blocks.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`ag-btn ${activeTab === 'preview' ? 'ag-btn-primary' : 'ag-btn-secondary'} ag-btn-sm`}
          >
            <Eye size={15} />
            <span>Live CMS Preview</span>
          </button>
        </div>

        {activeTab === 'blocks' && (
          <Button
            variant="primary"
            size="sm"
            icon={<Plus size={15} />}
            onClick={() => {
              setEditingBlock(null);
              setIsEditorOpen(true);
            }}
          >
            Add Content Block
          </Button>
        )}
      </div>

      {/* Main Tab Content */}
      {activeTab === 'preview' ? (
        <PublicPageRenderer page={page} blocks={blocks} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {blocks.length === 0 ? (
            <EmptyState
              icon={<Sparkles size={24} />}
              title="No blocks in page layout"
              message="Start building by adding your first content block (hero section, statistics, cards, or rich text)."
              actionLabel="Add First Block"
              onAction={() => {
                setEditingBlock(null);
                setIsEditorOpen(true);
              }}
            />
          ) : (
            blocks.map((block, index) => {
              const isFirst = index === 0;
              const isLast = index === blocks.length - 1;
              const isActive = block.is_active !== 0;

              return (
                <div
                  key={block.id || block.block_key || index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.15rem',
                    backgroundColor: 'var(--ag-bg-surface)',
                    border: '1px solid var(--ag-border)',
                    borderRadius: 'var(--ag-radius-sm)',
                    opacity: isActive ? 1 : 0.6,
                    gap: '1rem',
                  }}
                >
                  {/* Left: Reorder Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <button
                      type="button"
                      disabled={isFirst}
                      onClick={() => handleMove(index, 'up')}
                      className="ag-btn-ghost"
                      style={{ padding: 4, borderRadius: 4, cursor: isFirst ? 'not-allowed' : 'pointer', color: 'var(--ag-text-dim)' }}
                      title="Move Up"
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      type="button"
                      disabled={isLast}
                      onClick={() => handleMove(index, 'down')}
                      className="ag-btn-ghost"
                      style={{ padding: 4, borderRadius: 4, cursor: isLast ? 'not-allowed' : 'pointer', color: 'var(--ag-text-dim)' }}
                      title="Move Down"
                    >
                      <ArrowDown size={16} />
                    </button>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-dim)', minWidth: 20, textAlign: 'center' }}>
                      #{index + 1}
                    </span>
                  </div>

                  {/* Middle: Block Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <strong style={{ color: '#fff', fontSize: '0.9rem' }}>{block.block_key}</strong>
                      <Badge text={block.block_type.replace('_', ' ')} />
                      {!isActive && <Badge text="Disabled" status="archived" />}
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => handleToggleActive(index)}
                      className="ag-btn-ghost"
                      style={{ padding: 6, borderRadius: 4, color: isActive ? 'var(--ag-primary-text)' : 'var(--ag-text-dim)' }}
                      title={isActive ? 'Disable block' : 'Enable block'}
                    >
                      {isActive ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingBlock(block);
                        setIsEditorOpen(true);
                      }}
                      className="ag-btn-ghost"
                      style={{ padding: 6, borderRadius: 4 }}
                      title="Edit Block"
                    >
                      <Edit2 size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setBlockToDelete(block)}
                      className="ag-btn-ghost"
                      style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                      title="Delete Block"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Block Editor Modal */}
      <BlockEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        block={editingBlock}
        onSave={handleSaveBlock}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!blockToDelete}
        onClose={() => setBlockToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Content Block"
        message={`Are you sure you want to remove block "${blockToDelete?.block_key}" from this page layout?`}
      />
    </div>
  );
}
