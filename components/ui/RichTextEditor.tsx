'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExt from '@tiptap/extension-image';
import LinkExt from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { useEffect, useState, useRef } from 'react';
import {
  Bold, Italic, Strikethrough, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Minus, Link, Image, Undo, Redo, Code, Code2
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

function ToolbarButton({
  onClick, active, title, children,
}: {
  onClick: () => void; active?: boolean; title: string; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`p-2 rounded-lg text-sm transition-colors ${active ? 'bg-[#D4AF37] text-black' : 'text-neutral-400 hover:bg-white/10 hover:text-white'}`}
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const [isHtmlMode, setIsHtmlMode] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      ImageExt.configure({ HTMLAttributes: { class: 'blog-image' } }),
      LinkExt.configure({ openOnClick: false, HTMLAttributes: { class: 'blog-link', target: '_blank', rel: 'noopener noreferrer' } }),
      Placeholder.configure({ placeholder: placeholder || 'Write your article here...' }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: { class: 'rich-editor-content min-h-[300px] outline-none' },
    },
  });

  useEffect(() => {
    if (editor && !isHtmlMode && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor, isHtmlMode]);

  if (!editor) return null;

  const toggleHtmlMode = () => {
    if (isHtmlMode) {
      // Sync from textarea back to editor
      if (textareaRef.current) {
        onChange(textareaRef.current.value);
        editor.commands.setContent(textareaRef.current.value);
      }
    }
    setIsHtmlMode(!isHtmlMode);
  };

  const addLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const url = window.prompt('Enter image URL:');
    if (url) editor.chain().focus().setImage({ src: url }).run();
  };

  return (
    <div className="rounded-2xl border border-neutral-700 bg-white/5 overflow-hidden focus-within:border-[#D4AF37] transition-colors">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-0.5 p-2 border-b border-neutral-700 bg-white/5">
        <ToolbarButton title="Bold" onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')}><Bold size={15} /></ToolbarButton>
        <ToolbarButton title="Italic" onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')}><Italic size={15} /></ToolbarButton>
        <ToolbarButton title="Strikethrough" onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')}><Strikethrough size={15} /></ToolbarButton>
        <ToolbarButton title="Code" onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')}><Code size={15} /></ToolbarButton>
        <div className="w-px bg-neutral-700 mx-1" />
        <ToolbarButton title="Heading 1" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })}><Heading1 size={15} /></ToolbarButton>
        <ToolbarButton title="Heading 2" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })}><Heading2 size={15} /></ToolbarButton>
        <ToolbarButton title="Heading 3" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })}><Heading3 size={15} /></ToolbarButton>
        <div className="w-px bg-neutral-700 mx-1" />
        <ToolbarButton title="Bullet List" onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')}><List size={15} /></ToolbarButton>
        <ToolbarButton title="Numbered List" onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')}><ListOrdered size={15} /></ToolbarButton>
        <ToolbarButton title="Blockquote" onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')}><Quote size={15} /></ToolbarButton>
        <ToolbarButton title="Divider" onClick={() => editor.chain().focus().setHorizontalRule().run()}><Minus size={15} /></ToolbarButton>
        <div className="w-px bg-neutral-700 mx-1" />
        <ToolbarButton title="Add Link" onClick={addLink} active={editor.isActive('link')}><Link size={15} /></ToolbarButton>
        <ToolbarButton title="Add Image" onClick={addImage}><Image size={15} /></ToolbarButton>
        <div className="w-px bg-neutral-700 mx-1" />
        <ToolbarButton title="Undo" onClick={() => editor.chain().focus().undo().run()}><Undo size={15} /></ToolbarButton>
        <ToolbarButton title="Redo" onClick={() => editor.chain().focus().redo().run()}><Redo size={15} /></ToolbarButton>
        <div className="w-px bg-neutral-700 mx-1" />
        <ToolbarButton title="Raw HTML Source" onClick={toggleHtmlMode} active={isHtmlMode}>
          <Code2 size={15} /> <span className="ml-1 text-xs">HTML</span>
        </ToolbarButton>
      </div>

      {/* Editor */}
      <div className="p-4 text-sm text-white">
        {isHtmlMode ? (
          <textarea
            ref={textareaRef}
            defaultValue={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full min-h-[300px] bg-neutral-900 border border-neutral-700 rounded-xl p-4 font-mono text-sm text-neutral-300 outline-none focus:border-[#D4AF37] transition-all resize-y"
            placeholder="<p>Write your raw HTML here...</p>"
          />
        ) : (
          <EditorContent editor={editor} />
        )}
      </div>
    </div>
  );
}
