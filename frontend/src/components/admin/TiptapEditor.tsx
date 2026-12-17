'use client';

import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { MultilingualMap } from '@/lib/admin-api';

function SingleTiptap({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Image,
      Placeholder.configure({ placeholder: 'Matn, kod bloki yoki rasm kiriting...' }),
    ],
    content: value || '',
    onUpdate({ editor: ed }) {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) return null;

  const btn = (active: boolean) =>
    `rounded-lg p-1.5 text-xs transition-colors ${
      active
        ? 'bg-[var(--accent-primary)] text-white'
        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
    }`;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-1.5">
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btn(editor.isActive('heading', { level: 2 }))} title="H2"><Heading2 className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={btn(editor.isActive('heading', { level: 3 }))} title="H3"><Heading3 className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btn(editor.isActive('bold'))} title="Bold"><Bold className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btn(editor.isActive('italic'))} title="Italic"><Italic className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btn(editor.isActive('bulletList'))} title="Bullet list"><List className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btn(editor.isActive('orderedList'))} title="Ordered list"><ListOrdered className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={btn(editor.isActive('codeBlock'))} title="Code block"><Code className="h-4 w-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={btn(editor.isActive('blockquote'))} title="Quote"><Quote className="h-4 w-4" /></button>
        <button
          type="button"
          onClick={() => {
            const url = window.prompt('Havola URL:');
            if (url) editor.chain().focus().setLink({ href: url }).run();
          }}
          className={btn(editor.isActive('link'))}
          title="Link"
        >
          <Link2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            const url = window.prompt('Rasm URL (/uploads/... yoki https://...):');
            if (url) editor.chain().focus().setImage({ src: url }).run();
          }}
          className={btn(false)}
          title="Image"
        >
          <ImageIcon className="h-4 w-4" />
        </button>
      </div>
      <EditorContent
        editor={editor}
        className="rich-content min-h-[180px] p-4 text-sm outline-none [&_.ProseMirror]:min-h-[150px] [&_.ProseMirror]:outline-none"
      />
    </div>
  );
}

export function MultilingualTiptap({
  label,
  value,
  onChange,
}: {
  label: string;
  value: MultilingualMap;
  onChange: (next: MultilingualMap) => void;
}) {
  const [lang, setLang] = useState<keyof MultilingualMap>('uz');

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-[var(--text-secondary)]">
          {label}
        </label>
        <div className="flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-0.5 text-[11px] font-mono">
          {(['uz', 'ru', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`rounded-md px-2 py-0.5 uppercase ${
                lang === code
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
      <SingleTiptap
        key={lang}
        value={value[lang] || ''}
        onChange={(html) => onChange({ ...value, [lang]: html })}
      />
    </div>
  );
}
