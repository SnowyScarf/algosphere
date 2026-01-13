import React, { useState, useRef } from 'react';
import {
    Image, Play, Calendar, Newspaper, Smile, MoreHorizontal,
    ThumbsUp, MessageSquare, Repeat, Send, X, Code, Zap, Globe,
    PenTool, MapPin, Clock, Users
} from 'lucide-react';

const INITIAL_POSTS = [];

export default function Feed() {
    const [posts, setPosts] = useState(INITIAL_POSTS);
    const [newPostContent, setNewPostContent] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const [sortBy, setSortBy] = useState('latest');

    // Article Modal State
    const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
    const [articleTitle, setArticleTitle] = useState("");
    const [articleContent, setArticleContent] = useState("");
    const [articleImage, setArticleImage] = useState(null);

    // Event Modal State
    const [isEventModalOpen, setIsEventModalOpen] = useState(false);
    const [eventTitle, setEventTitle] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");
    const [eventDescription, setEventDescription] = useState("");

    // Comment State
    const [expandedComments, setExpandedComments] = useState(new Set());
    const [commentInputs, setCommentInputs] = useState({});

    const fileInputRef = useRef(null);
    const articleFileInputRef = useRef(null);

    // --- Media Helpers ---
    const handleImageSelect = (e, setImgState) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImgState(imageUrl);
        }
    };

    // --- Post Actions ---
    const handlePost = () => {
        if (!newPostContent.trim() && !selectedImage) return;

        const newPost = {
            id: Date.now(),
            author: "John Doe", // Mock current user
            role: "Full Stack Developer",
            avatar: "JD",
            content: newPostContent,
            image: selectedImage,
            likes: 0,
            comments: 0,
            time: "Just now",
            likedByMe: false,
            commentsList: []
        };

        setPosts([newPost, ...posts]);
        setNewPostContent("");
        setSelectedImage(null);
    };

    const handlePublishArticle = () => {
        if (!articleTitle.trim() || !articleContent.trim()) {
            alert("Please provide both a title and content for your article.");
            return;
        }

        const newArticle = {
            id: Date.now(),
            author: "John Doe",
            role: "Full Stack Developer",
            avatar: "JD",
            title: articleTitle,
            content: articleContent,
            image: articleImage,
            likes: 0,
            comments: 0,
            time: "Just now",
            isArticle: true,
            likedByMe: false,
            commentsList: []
        };

        setPosts([newArticle, ...posts]);
        setArticleTitle("");
        setArticleContent("");
        setArticleImage(null);
        setIsArticleModalOpen(false);
    };

    const handleCreateEvent = () => {
        if (!eventTitle.trim() || !eventDate.trim()) return;

        const newEvent = {
            id: Date.now(),
            author: "John Doe",
            role: "Full Stack Developer",
            avatar: "JD",
            content: eventDescription,
            eventDetails: {
                title: eventTitle,
                date: eventDate,
                location: eventLocation
            },
            likes: 0,
            comments: 0,
            time: "Just now",
            isEvent: true,
            likedByMe: false,
            commentsList: []
        };

        setPosts([newEvent, ...posts]);
        setEventTitle("");
        setEventDate("");
        setEventLocation("");
        setEventDescription("");
        setIsEventModalOpen(false);
    }

    const handleLike = (postId) => {
        setPosts(posts.map(post => {
            if (post.id === postId) {
                const isLiked = !post.likedByMe;
                return {
                    ...post,
                    likedByMe: isLiked,
                    likes: isLiked ? post.likes + 1 : post.likes - 1
                };
            }
            return post;
        }));
    };

    const handleRepost = (post) => {
        const repost = {
            ...post,
            id: Date.now(),
            author: "John Doe",
            role: "Full Stack Developer",
            avatar: "JD",
            time: "Just now",
            content: `Reposted: ${post.content}`,
            likes: 0,
            comments: 0,
            likedByMe: false,
            commentsList: []
        };
        setPosts([repost, ...posts]);
    };

    // --- Comment Actions ---
    const toggleComments = (postId) => {
        const newExpanded = new Set(expandedComments);
        if (newExpanded.has(postId)) {
            newExpanded.delete(postId);
        } else {
            newExpanded.add(postId);
        }
        setExpandedComments(newExpanded);
    };

    const handleAddComment = (postId) => {
        const text = commentInputs[postId];
        if (!text?.trim()) return;

        setPosts(posts.map(post => {
            if (post.id === postId) {
                return {
                    ...post,
                    comments: post.comments + 1,
                    commentsList: [
                        ...post.commentsList,
                        {
                            id: Date.now(),
                            author: "John Doe",
                            content: text,
                            time: "Just now"
                        }
                    ]
                };
            }
            return post;
        }));

        setCommentInputs({ ...commentInputs, [postId]: "" });
    };

    // --- Sort ---
    const getSortedPosts = () => {
        if (sortBy === 'top') {
            return [...posts].sort((a, b) => b.likes - a.likes);
        }
        return posts; // Default is already latest first usually, or we can sort by ID
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 h-full overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
                {/* LEFT COLUMN - FEED */}
                <div className="max-w-[720px] mx-auto w-full space-y-6">

                    {/* SECTION LABEL */}
                    <div className="flex items-center justify-between px-1">
                        <h6 className="text-xs font-bold text-muted-text/70 uppercase tracking-widest">Share an update</h6>
                    </div>

                    {/* LINKEDIN STYLE POST CREATOR */}
                    <div className="bg-surface border border-accent/20 p-4 rounded-xl shadow-xl relative overflow-hidden group hover:border-accent/40 transition-all duration-300">
                        {/* Glow Effect */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <div className="flex gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white text-lg shrink-0 border-2 border-surface shadow-lg">JD</div>
                            <div className="flex-1">
                                <textarea
                                    value={newPostContent}
                                    onChange={(e) => setNewPostContent(e.target.value)}
                                    placeholder="What's on your mind?"
                                    className="w-full bg-transparent border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-accent focus:border-accent outline-none placeholder-muted-text min-h-[80px] resize-none transition-all focus:bg-white/5"
                                />
                            </div>
                        </div>

                        {/* Selected Image Preview */}
                        {selectedImage && (
                            <div className="relative mb-4 ml-16 mr-2">
                                <img src={selectedImage} alt="Preview" className="w-full max-h-80 object-cover rounded-xl border border-white/10" />
                                <button
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white hover:bg-black/80 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}

                        <div className="flex justify-between items-center px-2 pt-2 border-t border-white/5">
                            <div className="flex gap-1 md:gap-2">
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="flex items-center gap-2 px-3 py-2 text-muted-text hover:bg-white/5 rounded-lg transition-colors group hover:text-white"
                                >
                                    <Image size={18} className="text-accent/80 group-hover:text-accent group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-bold hidden md:inline">Media</span>
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => handleImageSelect(e, setSelectedImage)}
                                />

                                <button
                                    onClick={() => setIsEventModalOpen(true)}
                                    className="flex items-center gap-2 px-3 py-2 text-muted-text hover:bg-white/5 rounded-lg transition-colors group hover:text-white"
                                >
                                    <Calendar size={18} className="text-amber-500/80 group-hover:text-amber-500 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-bold hidden md:inline">Event</span>
                                </button>

                                <button
                                    onClick={() => setIsArticleModalOpen(true)}
                                    className="flex items-center gap-2 px-3 py-2 text-muted-text hover:bg-white/5 rounded-lg transition-colors group hover:text-white"
                                >
                                    <Newspaper size={18} className="text-orange-500/80 group-hover:text-orange-500 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-bold hidden md:inline">Article</span>
                                </button>
                            </div>

                            <button
                                onClick={handlePost}
                                disabled={!newPostContent.trim() && !selectedImage}
                                className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${newPostContent.trim() || selectedImage
                                    ? 'bg-primary text-white hover:bg-secondary shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:-translate-y-0.5'
                                    : 'bg-white/5 text-muted-text cursor-not-allowed'
                                    }`}
                            >
                                Post
                            </button>
                        </div>
                    </div>

                    {/* FEED HEADER */}
                    <div className="flex items-center justify-between px-1 mt-8">
                        <h6 className="text-xs font-bold text-muted-text/70 uppercase tracking-widest">Recent Posts</h6>
                        <button
                            onClick={() => setSortBy(sortBy === 'latest' ? 'top' : 'latest')}
                            className="text-xs font-medium flex items-center gap-1.5 cursor-pointer text-muted-text hover:text-accent transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
                        >
                            Sort by: <span className="font-bold text-white capitalize">{sortBy}</span> <Zap size={14} className={sortBy === 'top' ? 'text-amber-400 fill-amber-400' : ''} />
                        </button>
                    </div>

                    {/* POSTS LIST */}
                    <div className="space-y-6">
                        {posts.length === 0 && (
                            <div className="text-center py-20 opacity-50">
                                <div className="inline-flex items-center justify-center p-4 rounded-full bg-white/5 mb-4">
                                    <Newspaper size={32} className="text-muted-text" />
                                </div>
                                <p className="text-muted-text">Your feed is empty. Start following people or create a post!</p>
                            </div>
                        )}

                        {getSortedPosts().map(post => (
                            <div key={post.id} className="bg-surface border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                                {/* Post Header */}
                                <div className="p-4 flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-sm font-bold text-white shrink-0 border border-white/5 shadow-inner">
                                        {post.avatar}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-sm font-bold text-white hover:text-accent cursor-pointer hover:underline transition-colors truncate">
                                                    {post.author}
                                                </h3>
                                                <p className="text-xs text-muted-text truncate">{post.role}</p>
                                                <div className="flex items-center gap-1 text-xs text-muted-text mt-0.5">
                                                    <span>{post.time}</span>
                                                    <span>•</span>
                                                    <Globe size={10} />
                                                </div>
                                            </div>
                                            <button className="text-muted-text hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Post Content */}
                                <div className="px-5 pb-3">
                                    {post.title && (
                                        <h2 className="text-xl font-bold text-white mb-2 leading-tight">{post.title}</h2>
                                    )}

                                    {/* EVENT CARD */}
                                    {post.isEvent && post.eventDetails && (
                                        <div className="mb-4 bg-white/5 rounded-xl overflow-hidden border border-white/5">
                                            <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-600"></div>
                                            <div className="p-4">
                                                <h3 className="text-lg font-bold text-white mb-2">{post.eventDetails.title}</h3>
                                                <div className="flex flex-col gap-2 text-sm text-slate-300">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={16} className="text-amber-500" />
                                                        <span>{new Date(post.eventDetails.date).toLocaleString()}</span>
                                                    </div>
                                                    {post.eventDetails.location && (
                                                        <div className="flex items-center gap-2">
                                                            <MapPin size={16} className="text-amber-500" />
                                                            <span>{post.eventDetails.location}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <button className="mt-4 w-full py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-bold transition-colors border border-white/5">
                                                    RSVP Now
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    <p className="text-[15px] text-slate-300 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                                </div>

                                {/* Post Image Attachment */}
                                {post.image && (
                                    <div className="mt-3">
                                        <img src={post.image} alt="Post content" className="w-full h-auto max-h-[600px] object-cover border-y border-white/5" />
                                    </div>
                                )}

                                {/* Engagement Stats */}
                                <div className="px-5 py-3 flex items-center justify-between border-b border-white/5 text-xs text-muted-text">
                                    <div className="flex items-center gap-1 hover:text-accent hover:underline cursor-pointer transition-colors">
                                        <div className={`p-1 rounded-full ${post.likedByMe ? 'bg-primary/20' : 'bg-primary/10'}`}>
                                            <ThumbsUp size={10} className={post.likedByMe ? "text-primary fill-primary" : "text-primary"} />
                                        </div>
                                        <span>{post.likes} likes</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="hover:text-white hover:underline cursor-pointer transition-colors">{post.comments} comments</span>
                                        <span className="hover:text-white hover:underline cursor-pointer transition-colors">0 reposts</span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="px-3 py-1.5 flex items-center justify-between">
                                    <button
                                        onClick={() => handleLike(post.id)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-white/5 transition-all group ${post.likedByMe ? 'text-accent' : 'text-muted-text hover:text-white'}`}
                                    >
                                        <ThumbsUp size={18} className={`group-hover:scale-110 transition-transform ${post.likedByMe ? 'fill-accent' : ''}`} />
                                        <span className="text-sm font-medium">Like</span>
                                    </button>
                                    <button
                                        onClick={() => toggleComments(post.id)}
                                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-white/5 text-muted-text hover:text-white transition-all group"
                                    >
                                        <MessageSquare size={18} className="group-hover:scale-110 transition-transform" />
                                        <span className="text-sm font-medium">Comment</span>
                                    </button>
                                    <button
                                        onClick={() => handleRepost(post)}
                                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-white/5 text-muted-text hover:text-white transition-all group"
                                    >
                                        <Repeat size={18} className="group-hover:scale-110 transition-transform" />
                                        <span className="text-sm font-medium">Repost</span>
                                    </button>
                                    <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-white/5 text-muted-text hover:text-white transition-all group">
                                        <Send size={18} className="group-hover:scale-110 transition-transform" />
                                        <span className="text-sm font-medium">Send</span>
                                    </button>
                                </div>

                                {/* Comment Section */}
                                {expandedComments.has(post.id) && (
                                    <div className="px-5 py-4 bg-app-bg/50 border-t border-white/5 animate-fade-in">
                                        <div className="space-y-4 mb-4">
                                            {post.commentsList.map(comment => (
                                                <div key={comment.id} className="flex gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-white shrink-0 border border-white/10">
                                                        {comment.author[0]}
                                                    </div>
                                                    <div className="bg-surface border border-white/5 p-3 rounded-r-xl rounded-bl-xl flex-1 shadow-sm">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span className="text-xs font-bold text-white">{comment.author}</span>
                                                            <span className="text-[10px] text-muted-text">{comment.time}</span>
                                                        </div>
                                                        <p className="text-xs text-slate-300 leading-relaxed">{comment.content}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {post.commentsList.length === 0 && (
                                                <div className="text-center py-4">
                                                    <p className="text-xs text-muted-text">No comments yet. Be the first to start the conversation!</p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex gap-3 items-center">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-white shrink-0">JD</div>
                                            <div className="flex-1 relative">
                                                <input
                                                    type="text"
                                                    placeholder="Add a comment..."
                                                    value={commentInputs[post.id] || ""}
                                                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                                                    className="w-full bg-surface border border-white/10 rounded-full pl-4 pr-10 py-2.5 text-sm text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all placeholder-muted-text"
                                                />
                                                <button
                                                    onClick={() => handleAddComment(post.id)}
                                                    className="absolute right-1.5 top-1.5 p-1.5 bg-primary hover:bg-secondary rounded-full text-white transition-colors"
                                                >
                                                    <Send size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT COLUMN - SIDEBAR */}
                <div className="hidden lg:block space-y-6">

                    {/* Trending Problems Card */}
                    <div className="bg-surface border border-white/5 rounded-xl p-5 shadow-lg">
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                            <Zap size={16} className="text-amber-400 fill-amber-400" />
                            Trending Problems
                        </h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="group cursor-pointer">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-sm font-medium text-slate-300 group-hover:text-accent transition-colors">Two Sum IV</span>
                                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">Easy</span>
                                    </div>
                                    <p className="text-xs text-muted-text">12.5k attempts today</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 text-xs font-bold text-accent hover:text-white transition-colors">View all</button>
                    </div>

                    {/* Suggested People Card */}
                    <div className="bg-surface border border-white/5 rounded-xl p-5 shadow-lg">
                        <h3 className="text-sm font-bold text-white mb-4">People you may know</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/5"></div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-white truncate">Sarah Dev</h4>
                                        <p className="text-xs text-muted-text truncate">Frontend @ Vercel</p>
                                    </div>
                                    <button className="p-1.5 rounded-lg bg-white/5 hover:bg-primary/20 text-muted-text hover:text-primary transition-colors">
                                        <Users size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-muted-text/60 px-2">
                        <span className="hover:underline cursor-pointer">About</span>
                        <span className="hover:underline cursor-pointer">Accessibility</span>
                        <span className="hover:underline cursor-pointer">Help Center</span>
                        <span className="hover:underline cursor-pointer">Privacy & Terms</span>
                        <span>© 2026 AlgoSphere</span>
                    </div>
                </div>
            </div>

            {/* WRITE ARTICLE MODAL */}
            {isArticleModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-surface border border-white/10 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
                        <div className="p-4 border-b border-white/10 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <PenTool size={18} className="text-orange-500" />
                                Write Article
                            </h2>
                            <button onClick={() => setIsArticleModalOpen(false)} className="text-muted-text hover:text-white">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-muted-text mb-1">Cover Image</label>
                                {articleImage ? (
                                    <div className="relative">
                                        <img src={articleImage} alt="Cover" className="w-full h-48 object-cover rounded-xl border border-white/10" />
                                        <button
                                            onClick={() => setArticleImage(null)}
                                            className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full text-white hover:bg-black/80"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <div
                                        onClick={() => articleFileInputRef.current?.click()}
                                        className="w-full h-32 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/50 hover:bg-white/5 transition-all group"
                                    >
                                        <Image size={24} className="text-muted-text group-hover:text-accent" />
                                        <span className="text-sm text-muted-text">Click to upload cover image</span>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    ref={articleFileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => handleImageSelect(e, setArticleImage)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-muted-text mb-1">Article Title *</label>
                                <input
                                    type="text"
                                    placeholder="Enter your headline..."
                                    value={articleTitle}
                                    onChange={(e) => setArticleTitle(e.target.value)}
                                    className="w-full bg-transparent border-b border-white/10 py-2 text-lg font-bold text-white placeholder-slate-500 focus:border-primary outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-muted-text mb-1">Content *</label>
                                <textarea
                                    placeholder="Write your thoughts..."
                                    value={articleContent}
                                    onChange={(e) => setArticleContent(e.target.value)}
                                    className="w-full bg-transparent border border-white/10 rounded-xl p-4 min-h-[200px] text-primary-text placeholder-slate-500 focus:border-primary outline-none resize-y transition-colors"
                                />
                            </div>
                        </div>

                        <div className="p-4 border-t border-white/10 flex justify-end gap-3">
                            <button
                                onClick={() => setIsArticleModalOpen(false)}
                                className="px-4 py-2 rounded-lg text-muted-text hover:text-white hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handlePublishArticle}
                                disabled={!articleTitle.trim() || !articleContent.trim()}
                                className={`px-6 py-2 rounded-lg font-bold text-white transition-all ${articleTitle.trim() && articleContent.trim()
                                    ? 'bg-primary hover:bg-indigo-500 shadow-lg shadow-primary/20'
                                    : 'bg-slate-800 text-muted-text cursor-not-allowed'
                                    }`}
                            >
                                Publish Article
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* EVENT MODAL */}
            {isEventModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-surface border border-white/10 w-full max-w-lg rounded-2xl shadow-2xl flex flex-col">
                        <div className="p-4 border-b border-white/10 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Calendar size={18} className="text-amber-500" />
                                Create Event
                            </h2>
                            <button onClick={() => setIsEventModalOpen(false)} className="text-muted-text hover:text-white">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <input
                                type="text"
                                placeholder="Event Name"
                                value={eventTitle}
                                onChange={(e) => setEventTitle(e.target.value)}
                                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary outline-none"
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-muted-text mb-1">Date & Time</label>
                                    <input
                                        type="datetime-local"
                                        value={eventDate}
                                        onChange={(e) => setEventDate(e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:border-primary outline-none"
                                        style={{ colorScheme: 'dark' }}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-muted-text mb-1">Location</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Remote / NYC"
                                        value={eventLocation}
                                        onChange={(e) => setEventLocation(e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:border-primary outline-none"
                                    />
                                </div>
                            </div>

                            <textarea
                                placeholder="Event Details..."
                                value={eventDescription}
                                onChange={(e) => setEventDescription(e.target.value)}
                                className="w-full bg-transparent border border-white/10 rounded-lg p-3 min-h-[100px] text-sm text-primary-text placeholder-slate-500 focus:border-primary outline-none resize-none"
                            />
                        </div>

                        <div className="p-4 border-t border-white/10 flex justify-end gap-3">
                            <button
                                onClick={() => setIsEventModalOpen(false)}
                                className="px-4 py-2 rounded-lg text-muted-text hover:text-white hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateEvent}
                                disabled={!eventTitle.trim() || !eventDate}
                                className={`px-6 py-2 rounded-lg font-bold text-white transition-all ${eventTitle.trim() && eventDate
                                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-lg shadow-orange-500/20'
                                    : 'bg-slate-800 text-muted-text cursor-not-allowed'
                                    }`}
                            >
                                Create Event
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
