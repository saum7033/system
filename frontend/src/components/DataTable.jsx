import React, { useState } from 'react';
import { Trash2, Check, X } from 'lucide-react';
import { PRIORITY_COLORS } from '../utils/columns';

function EditableCell({ value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value || '');

  if (!editing)
    return (
      <span onDoubleClick={() => setEditing(true)} title="Double-click to edit" style={{ cursor: 'text' }}>
        {value || <span style={{ color: '#2d4a3a' }}>—</span>}
      </span>
    );

  return (
    <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <input
        autoFocus
        value={val}
        onChange={e => setVal(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') { onSave(val); setEditing(false); }
          if (e.key === 'Escape') { setEditing(false); }
        }}
        style={{
          background: '#0d1f18',
          border: '1px solid #059669',
          borderRadius: 4,
          color: '#d1fae5',
          padding: '2px 6px',
          fontSize: 12,
          width: 130,
          fontFamily: "'DM Mono', monospace"
        }}
      />
      <button
        onClick={() => { onSave(val); setEditing(false); }}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4ade80', padding: 0 }}
      >
        <Check size={12} />
      </button>
      <button
        onClick={() => setEditing(false)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f87171', padding: 0 }}
      >
        <X size={12} />
      </button>
    </span>
  );
}

function PriorityBadge({ value }) {
  const c = PRIORITY_COLORS[value];

  if (!c)
    return <span style={{ color: '#4b5563' }}>{value || '—'}</span>;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        background: c.bg,
        color: c.text,
        padding: '2px 8px',
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 700
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: c.dot,
          display: 'inline-block'
        }}
      />
      {value}
    </span>
  );
}

function SourceBadge({ value }) {
  const manual = value === 'MANUAL';

  return (
    <span
      style={{
        display: 'inline-block',
        background: manual ? 'rgba(59,130,246,0.15)' : 'rgba(16,185,129,0.12)',
        color: manual ? '#93c5fd' : '#6ee7b7',
        border: `1px solid ${manual ? 'rgba(59,130,246,0.3)' : 'rgba(16,185,129,0.25)'}`,
        padding: '1px 8px',
        borderRadius: 10,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 1
      }}
    >
      {value || '—'}
    </span>
  );
}

export default function DataTable({ rows, cols, onDelete, onCellEdit, emptyMsg }) {
  if (!rows || rows.length === 0)
    return (
      <div style={{ padding: '28px 0', textAlign: 'center', color: '#2d4a3a', fontSize: 12, fontStyle: 'italic' }}>
        {emptyMsg || 'No data'}
      </div>
    );

  return (
    <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #1a3028' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 800 }}>
        <thead>
          <tr>
            {cols.map(c => (
              <th
                key={c.key}
                style={{
                  padding: '10px 12px',
                  textAlign: 'left',
                  color: '#6ee7b7',
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  borderBottom: '1px solid #1e3a2a',
                  background: '#070f0b'
                }}
              >
                {c.label}
              </th>
            ))}

            {(onDelete || onCellEdit) && (
              <th
                style={{
                  padding: '10px 12px',
                  color: '#6ee7b7',
                  fontSize: 10,
                  letterSpacing: 1,
                  background: '#070f0b',
                  borderBottom: '1px solid #1e3a2a',
                  width: 52
                }}
              >
                ACT.
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.id ?? i}
              style={{
                background: i % 2 === 0 ? 'rgba(9,22,17,0.5)' : 'rgba(6,15,10,0.4)'
              }}
            >
              {cols.map(c => (
                <td
                  key={c.key}
                  style={{
                    padding: '8px 12px',
                    color: '#d1fae5',
                    whiteSpace: 'nowrap',
                    maxWidth: 190,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    borderBottom: '1px solid #0d2318'
                  }}
                >
                  {c.key === 'priorityColour' ? (
                    <PriorityBadge value={row[c.key]} />
                  ) : c.key === 'source' ? (
                    <SourceBadge value={row[c.key]} />
                  ) : onCellEdit ? (
                    <EditableCell
                      value={row[c.key]}
                      onSave={v => onCellEdit(row.id ?? i, c.key, v)}
                    />
                  ) : (
                    row[c.key] || <span style={{ color: '#2d4a3a' }}>—</span>
                  )}
                </td>
              ))}

              {(onDelete || onCellEdit) && (
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #0d2318' }}>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row.id ?? i, row)}
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        border: '1px solid rgba(239,68,68,0.25)',
                        color: '#f87171',
                        borderRadius: 6,
                        padding: '3px 9px',
                        cursor: 'pointer',
                        fontSize: 11,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}