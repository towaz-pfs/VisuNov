/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Play, Copy, Check, Link2, Sparkles } from 'lucide-react';
import { encodeUrlToBase64Url, extractNoteArticleId, normalizeInputUrl } from '../utils/urlCodec';

interface PlayLinkGeneratorProps {
  baseUrl: string;
  blogUrl: string;
  onBlogUrlChange: (url: string) => void;
  onTestLoad: (url: string) => void;
  cinemaQuerySuffix?: string;
  compact?: boolean;
}

export default function PlayLinkGenerator({
  baseUrl,
  blogUrl,
  onBlogUrlChange,
  onTestLoad,
  cinemaQuerySuffix = '',
  compact = false,
}: PlayLinkGeneratorProps) {
  const [copiedKey, setCopiedKey] = useState<'base64' | 'normal' | 'note' | null>(null);

  const normalizedUrl = useMemo(() => normalizeInputUrl(blogUrl), [blogUrl]);

  const isValidHttpUrl = useMemo(() => {
    if (!normalizedUrl) return false;
    try {
      const parsed = new URL(normalizedUrl);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }, [normalizedUrl]);

  const noteArticleId = useMemo(
    () => (isValidHttpUrl ? extractNoteArticleId(normalizedUrl) : null),
    [isValidHttpUrl, normalizedUrl]
  );

  const base64LinkUrl = useMemo(() => {
    if (!isValidHttpUrl) return '';
    const encoded = encodeUrlToBase64Url(normalizedUrl);
    return `${baseUrl}?u=${encoded}${cinemaQuerySuffix}`;
  }, [baseUrl, normalizedUrl, isValidHttpUrl, cinemaQuerySuffix]);

  const normalLinkUrl = useMemo(() => {
    if (!isValidHttpUrl) return '';
    return `${baseUrl}?url=${encodeURIComponent(normalizedUrl)}${cinemaQuerySuffix}`;
  }, [baseUrl, normalizedUrl, isValidHttpUrl, cinemaQuerySuffix]);

  const noteShortLinkUrl = useMemo(() => {
    if (!noteArticleId) return '';
    return `${baseUrl}?n=${noteArticleId}${cinemaQuerySuffix}`;
  }, [baseUrl, noteArticleId, cinemaQuerySuffix]);

  const handleCopyLink = (text: string, key: 'base64' | 'normal' | 'note') => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  };

  return (
    <div className={`bg-white border border-zinc-200 rounded-xl ${compact ? 'p-4' : 'p-4 md:p-5'} space-y-3.5`}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <label className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
          <Link2 className="w-4 h-4 text-emerald-600" />
          <span>再生リンク生成（note・ブログ記事URLから作成）</span>
        </label>
        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
          OGPリッチカード対応
        </span>
      </div>

      <div className="flex gap-2">
        <input
          type="url"
          value={blogUrl}
          onChange={(e) => onBlogUrlChange(e.target.value)}
          className="flex-1 text-xs px-3 py-2.5 border border-zinc-200 rounded-lg focus:outline-none focus:border-emerald-500 bg-zinc-50 focus:bg-white text-zinc-800"
          placeholder="https://note.com/ユーザー名/n/記事ID またはブログ記事URLを貼り付け"
        />
        <button
          type="button"
          onClick={() => onTestLoad(blogUrl)}
          disabled={!isValidHttpUrl}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-300 disabled:cursor-not-allowed text-white font-bold text-xs rounded-lg transition-all shadow-xs cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Play className="w-3.5 h-3.5" />
          <span>テスト読込</span>
        </button>
      </div>

      {isValidHttpUrl ? (
        <div className="space-y-3 pt-1">
          {/* Default: Rich Card Link (?u=...) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-emerald-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>リッチカード用リンク（標準・URLセーフBase64形式）</span>
              </span>
            </div>
            <div className="bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-200 font-mono text-[11px] text-zinc-800 break-all flex items-center justify-between gap-3">
              <span className="select-all flex-1 line-clamp-2">{base64LinkUrl}</span>
              <button
                type="button"
                onClick={() => handleCopyLink(base64LinkUrl, 'base64')}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-[11px] rounded-md transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                {copiedKey === 'base64' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>コピー完了</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>コピー</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Secondary action buttons: Normal (?url=...) & note short (?n=...) */}
          <div className="flex flex-wrap items-center gap-2">
            {noteArticleId && (
              <button
                type="button"
                onClick={() => handleCopyLink(noteShortLinkUrl, 'note')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[11px] font-bold transition-all cursor-pointer"
                title={noteShortLinkUrl}
              >
                {copiedKey === 'note' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedKey === 'note'
                    ? 'note短縮リンクをコピーしました'
                    : `note短縮リンク（?n=${noteArticleId}）をコピー`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCopyLink(normalLinkUrl, 'normal')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 text-[11px] font-bold transition-all cursor-pointer"
              title={normalLinkUrl}
            >
              {copiedKey === 'normal' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedKey === 'normal'
                  ? '通常リンクをコピーしました'
                  : '通常リンク（?url=...）をコピー'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-zinc-500 leading-relaxed">
          記事URLを貼り付けると、SNSやnoteでOGPカードが綺麗に表示される
          <code className="bg-zinc-100 px-1 py-0.5 rounded mx-0.5 font-mono">?u=...</code>
          形式のリッチカード用リンクを自動生成します（note記事の場合は短縮形式
          <code className="bg-zinc-100 px-1 py-0.5 rounded mx-0.5 font-mono">?n=記事ID</code>
          も選べます）。
        </p>
      )}
    </div>
  );
}
