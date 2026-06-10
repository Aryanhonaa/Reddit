import { useState, useRef, useEffect } from 'react';
import { usePosts } from '../hooks/usePosts';
import PostItem from './PostItem';

interface Props {
  id: string;
  name: string;
  onDelete: (id: string) => void;
}

export default function Lane({ id, name, onDelete }: Props) {
  const { posts, status, refresh, error } = usePosts(name);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col bg-gray-900 rounded-xl border border-gray-800 overflow-hidden h-full">
      
      
      <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
        <span className="font-semibold text-orange-400 text-sm">r/{name}</span>

        <div className="relative" ref={menuRef}>
          <button
            className="text-gray-400 hover:text-white text-xl px-2 rounded hover:bg-gray-700 transition"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Lane options"
          >
            ⋮
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1 w-36 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-10 overflow-hidden">
              <button
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
                onClick={() => { setMenuOpen(false); refresh(); }}
              >
                🔄 Refresh
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition"
                onClick={() => { setMenuOpen(false); onDelete(id); }}
              >
                🗑 Delete
              </button>
            </div>
          )}
        </div>
      </div>

  
      <div className="flex-1 overflow-y-auto divide-y divide-gray-800">

        {status === 'loading' && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-gray-500">
            <div className="w-6 h-6 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Loading…</span>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-red-400">
            <span className="text-sm">⚠️ {error}</span>
            <button
              className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 px-3 py-1.5 rounded-md transition"
              onClick={refresh}
            >
              Retry
            </button>
          </div>
        )}

        {status === 'success' && posts.length === 0 && (
          <div className="flex items-center justify-center py-16 text-gray-500 text-sm">
            No posts found.
          </div>
        )}

        {status === 'success' &&
          posts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
      </div>
    </div>
  );
}