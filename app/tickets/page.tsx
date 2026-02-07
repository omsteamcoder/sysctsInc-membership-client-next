"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { api, Ticket, TicketComment } from "@/lib/api";
import { EmptyState } from "@/components/tickets/EmptyState";
import { TicketListItem } from "@/components/tickets/TicketListItem";
import { TicketDetailView } from "@/components/tickets/TicketDetailView";
import { NewTicketForm } from "@/components/tickets/NewTicketForm";
import { TicketCard } from "@/components/tickets/TicketCard";
import { UploadedFile } from "@/lib/image-upload";

import {
  MessageSquare,
  Plus,
  Filter,
  Search,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  MessageCircle,
  User,
  Tag,
  ChevronLeft,
  Send,
  Loader2,
  Calendar,
  Hash,
  AlertTriangle,
  X,
  Image as ImageIcon,
  Paperclip,
  Eye,
  Download,
  Trash2,
  Phone,
  Mail,
  Globe,
  Shield,
  CreditCard,
  FileText,
  Upload,
  Check,
  MoreVertical,
  Star,
  Bell,
  Menu,
  Grid,
  List,
  ChevronRight,
  ShieldCheck,
  Zap,
  Sparkles,
  MessageSquareMore,
  Bot,
  ThumbsUp,
  Smile,
} from "lucide-react";

export default function ModernTicketsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<
    (TicketComment & { user_name?: string; user_avatar?: string })[]
  >([]);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterPriority, setFilterPriority] = useState<string>("ALL");

  // New ticket state
  const [newTicketData, setNewTicketData] = useState({
    subject: "",
    description: "",
    category: "GENERAL",
    priority: "NORMAL",
  });
  const [newTicketFiles, setNewTicketFiles] = useState<UploadedFile[]>([]);
  const [newCommentFiles, setNewCommentFiles] = useState<UploadedFile[]>([]);

  const commentInputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = await api.tickets.getMyTickets();
      setTickets(data);
    } catch (error: any) {
      toast.error("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (ticketId: number) => {
    try {
      const data = await api.tickets.getComments(ticketId);
      // In production, you would join user data here
      const commentsWithUsers = data.map((comment) => ({
        ...comment,
        user_name: comment.user_id === user?.id ? user.name : "Support Agent",
        user_avatar: "",
      }));
      setComments(commentsWithUsers);
    } catch (error: any) {
      toast.error("Failed to load comments");
    }
  };

  const handleSelectTicket = async (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setShowNewTicket(false);
    await fetchComments(ticket.id);
    // Scroll to top on mobile
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCreateTicket = async () => {
    if (!newTicketData.subject.trim()) {
      toast.error("Subject is required");
      return;
    }

    try {
      setSubmitting(true);

      // Extract file URLs from uploaded files
      const fileUrls = await Promise.all(
        newTicketFiles.map(async (file) => {
          // Upload file if it's a File object
          if (file.originalFile) {
            try {
              const uploadResponse = await api.tickets.uploadFiles([
                file.originalFile,
              ]);
              return uploadResponse[0]?.url || file.url;
            } catch (error) {
              console.error("Failed to upload file:", error);
              return file.url; // Fallback to base64 URL
            }
          }
          return file.url;
        }),
      );

      await api.tickets.createTicket(
        {
          subject: newTicketData.subject,
          description: newTicketData.description,
          category: newTicketData.category,
          priority: newTicketData.priority,
        },
        // Pass the File objects for upload
        newTicketFiles
          .filter((f) => f.originalFile)
          .map((f) => f.originalFile!),
      );

      toast.success("Ticket created successfully!");
      setShowNewTicket(false);
      setNewTicketData({
        subject: "",
        description: "",
        category: "GENERAL",
        priority: "NORMAL",
      });
      setNewTicketFiles([]);
      fetchTickets();
    } catch (error: any) {
      toast.error("Failed to create ticket");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddComment = async () => {
    if (!selectedTicket || !newComment.trim()) return;

    try {
      setSubmitting(true);

      // Upload files if they exist
      const fileUrls = await Promise.all(
        newCommentFiles.map(async (file) => {
          if (file.originalFile) {
            try {
              const uploadResponse = await api.tickets.uploadFiles([
                file.originalFile,
              ]);
              return uploadResponse[0]?.url || file.url;
            } catch (error) {
              console.error("Failed to upload file:", error);
              return file.url;
            }
          }
          return file.url;
        }),
      );

      await api.tickets.addComment(
        selectedTicket.id,
        {
          comment: newComment,
        },
        newCommentFiles
          .filter((f) => f.originalFile)
          .map((f) => f.originalFile!),
      );

      setNewComment("");
      setNewCommentFiles([]);
      fetchComments(selectedTicket.id);
      toast.success("Comment added");
    } catch (error: any) {
      toast.error("Failed to add comment");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.subject
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "ALL" || ticket.status === filterStatus;
    const matchesPriority =
      filterPriority === "ALL" || ticket.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "OPEN":
        return {
          icon: <AlertCircle className="w-3 h-3" />,
          color: "bg-amber-500 text-white",
          textColor: "text-amber-600",
        };
      case "IN_PROGRESS":
        return {
          icon: <Clock className="w-3 h-3" />,
          color: "bg-blue-500 text-white",
          textColor: "text-blue-600",
        };
      case "RESOLVED":
        return {
          icon: <CheckCircle className="w-3 h-3" />,
          color: "bg-emerald-500 text-white",
          textColor: "text-emerald-600",
        };
      case "CLOSED":
        return {
          icon: <XCircle className="w-3 h-3" />,
          color: "bg-gray-500 text-white",
          textColor: "text-gray-600",
        };
      default:
        return {
          icon: <AlertCircle className="w-3 h-3" />,
          color: "bg-gray-500 text-white",
          textColor: "text-gray-600",
        };
    }
  };

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return {
          icon: <Zap className="w-3 h-3" />,
          color: "bg-gradient-to-r from-rose-500 to-pink-500 text-white",
          textColor: "text-rose-600",
        };
      case "HIGH":
        return {
          icon: <AlertTriangle className="w-3 h-3" />,
          color: "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
          textColor: "text-orange-600",
        };
      case "NORMAL":
        return {
          icon: <ShieldCheck className="w-3 h-3" />,
          color: "bg-gradient-to-r from-indigo-500 to-blue-500 text-white",
          textColor: "text-indigo-600",
        };
      case "LOW":
        return {
          icon: <Sparkles className="w-3 h-3" />,
          color: "bg-gradient-to-r from-slate-500 to-gray-500 text-white",
          textColor: "text-slate-600",
        };
      default:
        return {
          icon: <ShieldCheck className="w-3 h-3" />,
          color: "bg-gradient-to-r from-indigo-500 to-blue-500 text-white",
          textColor: "text-indigo-600",
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center animate-pulse">
              <MessageSquareMore className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-20"></div>
          </div>
          <p className="text-sm font-black uppercase tracking-widest text-gray-400">
            Loading Support Center
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100">
      {/* Enhanced Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/dashboard")}
                className="p-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all shadow-sm hover:shadow-md"
              >
                <ChevronLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                  Support Center
                </h1>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <Bot size={12} />
                  AI-powered ticket management
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">
                    {user?.name?.[0] || "U"}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-bold block leading-tight">
                    {user?.name || "User"}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {user?.email?.split("@")[0]}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowNewTicket(true);
                  setSelectedTicket(null);
                }}
                className="group relative bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 active:scale-95"
              >
                <div className="flex items-center gap-2">
                  <Plus size={18} />
                  <span>New Ticket</span>
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Tickets List & Filters */}
          <div className="lg:col-span-2">
            {/* Search and Filters Bar */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search tickets by subject or description..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    className="px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="ALL">All Status</option>
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="CLOSED">Closed</option>
                  </select>

                  <select
                    className="px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                  >
                    <option value="ALL">All Priority</option>
                    <option value="LOW">Low</option>
                    <option value="NORMAL">Normal</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>

                  <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-900 rounded-xl p-1">
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-lg ${viewMode === "list" ? "bg-white dark:bg-gray-800 shadow-sm" : ""}`}
                    >
                      <List size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-white dark:bg-gray-800 shadow-sm" : ""}`}
                    >
                      <Grid size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tickets Grid/List */}
            {filteredTickets.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700 p-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-indigo-600" size={36} />
                </div>
                <h3 className="text-lg font-bold mb-2">No tickets found</h3>
                <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                  {searchQuery ||
                  filterStatus !== "ALL" ||
                  filterPriority !== "ALL"
                    ? "Try adjusting your search or filters"
                    : "You haven't created any support tickets yet"}
                </p>
                <button
                  onClick={() => setShowNewTicket(true)}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:shadow-lg transition-all"
                >
                  <Plus size={18} />
                  Create your first ticket
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTickets.map((ticket) => (
                  <TicketCard
                    key={ticket.id}
                    ticket={ticket}
                    onClick={() => handleSelectTicket(ticket)}
                    isSelected={selectedTicket?.id === ticket.id}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTickets.map((ticket) => (
                  <TicketListItem
                    key={ticket.id}
                    ticket={ticket}
                    onClick={() => handleSelectTicket(ticket)}
                    isSelected={selectedTicket?.id === ticket.id}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Detail/Form Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {showNewTicket ? (
                <NewTicketForm
                  data={newTicketData}
                  files={newTicketFiles}
                  onChange={setNewTicketData}
                  onFilesChange={setNewTicketFiles}
                  onSubmit={handleCreateTicket}
                  onCancel={() => setShowNewTicket(false)}
                  submitting={submitting}
                />
              ) : selectedTicket ? (
                <TicketDetailView
                  ticket={selectedTicket}
                  comments={comments}
                  newComment={newComment}
                  newCommentFiles={newCommentFiles}
                  onCommentChange={setNewComment}
                  onCommentFilesChange={setNewCommentFiles}
                  onAddComment={handleAddComment}
                  onBack={() => setSelectedTicket(null)}
                  currentUser={user}
                  commentInputRef={commentInputRef}
                  messagesEndRef={messagesEndRef}
                />
              ) : (
                <EmptyState />
              )}

              {/* Quick Stats */}
              {!showNewTicket && (
                <div className="mt-6 bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] opacity-80">
                        Support Stats
                      </h4>
                      <Bell className="w-4 h-4 opacity-60" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-xl p-3 backdrop-blur-sm">
                        <div className="text-lg font-black">
                          {
                            tickets.filter(
                              (t) =>
                                t.status === "OPEN" ||
                                t.status === "IN_PROGRESS",
                            ).length
                          }
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-tighter opacity-60">
                          Active
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3 backdrop-blur-sm">
                        <div className="text-lg font-black">
                          {
                            tickets.filter((t) => t.status === "RESOLVED")
                              .length
                          }
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-tighter opacity-60">
                          Solved
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-[10px] opacity-60">
                        Avg. response time
                      </p>
                      <p className="text-sm font-bold">2 hours</p>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const ArrowUp = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);
