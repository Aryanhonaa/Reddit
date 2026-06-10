import type { RedditPost } from '../types';

export default function PostItem({ post }: { post: RedditPost }) {
  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-3 px-4 py-3 hover:bg-gray-800 transition group"
    >
    
      <div className="flex flex-col items-center gap-0.5 min-w-[36px]">
        <span className="text-gray-500 group-hover:text-orange-400 transition text-xs">▲</span>
        <span className="text-xs font-semibold text-gray-400">
          {post.score?.toLocaleString()}
        </span>
      </div>

   
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <p className="text-sm text-gray-100 leading-snug line-clamp-2 group-hover:text-white transition">
          {post.title}
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-500">
       
          <span>·</span>
          <span>{post.numComments?.toLocaleString()} comments</span>
        </div>
      </div>
    </a>
  );
}