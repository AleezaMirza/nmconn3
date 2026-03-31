import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, MessageCircle, Pin, Send, Plus } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type ForumPost } from '../../data/mockDashboard';

export function ForumPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [posts, setPosts] = useState<ForumPost[]>(data.forumPosts);
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('General');
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Development', 'Concern', 'Activity', 'Suggestion', 'Sports', 'General'];
  const filtered = filter === 'All' ? posts : posts.filter(p => p.category === filter);

  const handleNewPost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;
    const post: ForumPost = {
      id: `f${Date.now()}`,
      author: 'You',
      authorInitials: 'YU',
      title: newPostTitle,
      content: newPostContent,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      replies: 0,
      likes: 0,
      category: newPostCategory,
    };
    setPosts([post, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPost(false);
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  if (selectedPost) {
    return (
      <div className="p-4 md:p-6 animate-fade-in">
        <button onClick={() => setSelectedPost(null)} className="text-sm text-blue-400 hover:text-blue-300 mb-4">
          ← Back to Forum
        </button>
        <div className="glass rounded-2xl p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
              {selectedPost.authorInitials}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">{selectedPost.title}</h2>
              <p className="text-xs text-white/40">{selectedPost.author} · {selectedPost.date} · {selectedPost.category}</p>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-6">{selectedPost.content}</p>
          <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/5">
            <button onClick={() => handleLike(selectedPost.id)} className="flex items-center gap-1 text-white/40 hover:text-blue-400 transition-colors text-sm">
              <ThumbsUp className="w-4 h-4" /> {selectedPost.likes}
            </button>
            <span className="flex items-center gap-1 text-white/40 text-sm">
              <MessageCircle className="w-4 h-4" /> {selectedPost.replies} replies
            </span>
          </div>

          {/* Mock replies */}
          <div className="space-y-4 mb-6">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">AP</div>
              <div className="glass rounded-xl p-3 flex-1">
                <p className="text-xs font-medium text-white/70">Amit Patil <span className="text-white/30 font-normal">· 2h ago</span></p>
                <p className="text-sm text-white/50 mt-1">Great initiative! I fully support this. We need more such projects in our area.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">SK</div>
              <div className="glass rounded-xl p-3 flex-1">
                <p className="text-xs font-medium text-white/70">Sneha Kulkarni <span className="text-white/30 font-normal">· 5h ago</span></p>
                <p className="text-sm text-white/50 mt-1">Can we also add a jogging track? That would be beneficial for morning walkers.</p>
              </div>
            </div>
          </div>

          {/* Reply input */}
          <div className="flex gap-3">
            <input
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder="Write a reply..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40"
            />
            <button
              onClick={() => setReplyText('')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Send className="w-4 h-4" /> Reply
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Community Forum</h1>
          <p className="text-sm text-white/40 mt-0.5">Share ideas and discuss local topics with your community</p>
        </div>
        <button
          onClick={() => setShowNewPost(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNewPost(false)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-lg bg-[#1a2332]">
            <h3 className="text-lg font-semibold text-white mb-4">Create New Post</h3>
            <select
              value={newPostCategory}
              onChange={e => setNewPostCategory(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white mb-3 focus:outline-none"
            >
              {categories.filter(c => c !== 'All').map(c => <option key={c} value={c} className="bg-[#1a2332]">{c}</option>)}
            </select>
            <input
              value={newPostTitle}
              onChange={e => setNewPostTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none"
            />
            <textarea
              value={newPostContent}
              onChange={e => setNewPostContent(e.target.value)}
              placeholder="Write your post..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-4 focus:outline-none resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowNewPost(false)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={handleNewPost} className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">Post</button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              filter === cat ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40 hover:text-white/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts list */}
      <div className="space-y-2">
        {filtered.map(post => (
          <button
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="w-full glass glass-hover rounded-xl p-4 text-left transition-all duration-200 hover:scale-[1.005]"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                {post.authorInitials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-medium text-white/85 truncate">{post.title}</h3>
                  {post.pinned && <Pin className="w-3 h-3 text-amber-400 shrink-0" />}
                </div>
                <p className="text-xs text-white/30">{post.author} · {post.date}</p>
                <p className="text-xs text-white/40 mt-1.5 line-clamp-1">{post.content}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-[10px] text-white/25 flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {post.likes}</span>
                  <span className="text-[10px] text-white/25 flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.replies}</span>
                  <span className="text-[10px] bg-white/5 text-white/30 px-1.5 py-0.5 rounded">{post.category}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
