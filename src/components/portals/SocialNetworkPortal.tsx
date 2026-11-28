import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import {
  Users,
  Heart,
  MessageSquare,
  Share2,
  Plus,
  Send,
  Sparkles,
  Tag,
} from 'lucide-react';

export const SocialNetworkPortal: React.FC = () => {
  const { posts, addPost, likePost, addComment } = useCampusData();

  const [newPostText, setNewPostText] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'General' | 'Club' | 'Placement' | 'Academic' | 'Event'>('General');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostText.trim()) {
      addPost(newPostText.trim(), newPostCategory);
      setNewPostText('');
    }
  };

  const handleAddCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput.trim()) {
      addComment(postId, commentInput.trim());
      setCommentInput('');
    }
  };

  const filteredPosts =
    activeCategoryFilter === 'All'
      ? posts
      : posts.filter((p) => p.category === activeCategoryFilter);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Create Post Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-500" /> Share with Campus OS Community
        </h3>

        <form onSubmit={handleCreatePost} className="space-y-3">
          <textarea
            rows={3}
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            placeholder="Share an academic project, club announcement, hackathon idea, or query..."
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all"
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Category:</span>
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              >
                <option value="General">General</option>
                <option value="Club">Club</option>
                <option value="Placement">Placement</option>
                <option value="Academic">Academic</option>
                <option value="Event">Event</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={!newPostText.trim()}
              className="px-5 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Post to Campus Feed
            </button>
          </div>
        </form>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'General', 'Club', 'Placement', 'Academic', 'Event'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeCategoryFilter === cat
                ? 'bg-indigo-600 text-white font-bold'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Social Feed List */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{post.authorName}</h4>
                  <p className="text-[10px] text-slate-500">{post.authorRole} • {post.timestamp}</p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                {post.category}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {post.content}
            </p>

            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt="Post Attachment"
                className="w-full max-h-80 object-cover rounded-2xl border border-slate-200 dark:border-slate-700"
              />
            )}

            {/* Interaction Bar */}
            <div className="flex items-center gap-6 pt-2 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-500">
              <button
                onClick={() => likePost(post.id)}
                className={`flex items-center gap-1.5 font-semibold transition-colors ${
                  post.isLiked ? 'text-red-500' : 'hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                <span>{post.likes} Likes</span>
              </button>

              <button
                onClick={() =>
                  setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)
                }
                className="flex items-center gap-1.5 font-semibold hover:text-indigo-600 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments.length} Comments</span>
              </button>
            </div>

            {/* Comments Thread */}
            {activeCommentPostId === post.id && (
              <div className="pt-3 space-y-3 border-t border-slate-100 dark:border-slate-700">
                <form
                  onSubmit={(e) => handleAddCommentSubmit(post.id, e)}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
                  >
                    Reply
                  </button>
                </form>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {post.comments.map((cmt) => (
                    <div
                      key={cmt.id}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs space-y-0.5"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                        <span>{cmt.author}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{cmt.time}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{cmt.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
