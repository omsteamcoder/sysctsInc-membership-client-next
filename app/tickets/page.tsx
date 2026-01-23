"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useAuth } from "@/contexts/AuthContext";
import { api, Ticket } from "@/lib/api";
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
} from "lucide-react";

export default function TicketsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<
    Array<{ id: number; user_id: number; comment: string; created_at: string }>
  >([]);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // New ticket form
  const [newTicketData, setNewTicketData] = useState({
    subject: "",
    description: "",
    category: "GENERAL",
    priority: "NORMAL",
  });

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = await api.tickets.getMyTickets();
      console.log(data);

      setTickets(data);
    } catch (error: any) {
      toast.error("Failed to load tickets: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (ticketId: number) => {
    try {
      const data = await api.tickets.getComments(ticketId);
      setComments(data);
    } catch (error: any) {
      toast.error("Failed to load comments");
    }
  };

  const handleSelectTicket = async (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setShowNewTicket(false);
    await fetchComments(ticket.id);
  };

  const handleCreateTicket = async () => {
    if (!newTicketData.subject.trim()) {
      toast.error("Subject is required");
      return;
    }

    try {
      setSubmitting(true);
      await api.tickets.createTicket(newTicketData);
      toast.success("Ticket created successfully!");
      setShowNewTicket(false);
      setNewTicketData({
        subject: "",
        description: "",
        category: "GENERAL",
        priority: "NORMAL",
      });
      fetchTickets();
    } catch (error: any) {
      toast.error("Failed to create ticket: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddComment = async () => {
    if (!selectedTicket || !newComment.trim()) return;

    try {
      await api.tickets.addComment(selectedTicket.id, newComment);
      setNewComment("");
      fetchComments(selectedTicket.id);
    } catch (error: any) {
      toast.error("Failed to add comment");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "RESOLVED":
        return <CheckCircle className="w-4 h-4" />;
      case "IN_PROGRESS":
        return <Clock className="w-4 h-4" />;
      case "CLOSED":
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPEN":
        return "text-amber-600 bg-amber-50 dark:bg-amber-900/20";
      case "IN_PROGRESS":
        return "text-blue-600 bg-blue-50 dark:bg-blue-900/20";
      case "RESOLVED":
        return "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20";
      case "CLOSED":
        return "text-gray-600 bg-gray-50 dark:bg-gray-800";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return "text-rose-600 bg-rose-50 dark:bg-rose-900/20";
      case "HIGH":
        return "text-orange-600 bg-orange-50 dark:bg-orange-900/20";
      case "NORMAL":
        return "text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20";
      case "LOW":
        return "text-slate-600 bg-slate-50 dark:bg-slate-800";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
          <p className="text-sm font-black uppercase tracking-widest text-gray-400">
            Loading Workspace
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-gray-900 dark:text-gray-100 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/dashboard")}
                className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-500 hover:text-indigo-600 transition-all shadow-sm"
              >
                <ChevronLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
                  Support Center
                </h1>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                  Identity Support & Tickets
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-xs font-bold">
                  {user?.name || "User"}
                </span>
                <span className="text-[10px] text-gray-400 font-medium">
                  {user?.email}
                </span>
              </div>
              <button
                onClick={() => {
                  setShowNewTicket(true);
                  setSelectedTicket(null);
                }}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-200 dark:shadow-none active:scale-95"
              >
                <Plus size={16} /> New Request
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Active Requests ({tickets.length})
              </h3>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-indigo-600">
                  <Search size={16} />
                </button>
                <button className="p-2 text-gray-400 hover:text-indigo-600">
                  <Filter size={16} />
                </button>
              </div>
            </div>

            {tickets.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-200 dark:border-gray-700 p-12 text-center">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-indigo-600" size={32} />
                </div>
                <h3 className="text-lg font-bold mb-1">Clear Inbox</h3>
                <p className="text-sm text-gray-500 mb-6">
                  You don't have any support tickets yet.
                </p>
                <button
                  onClick={() => setShowNewTicket(true)}
                  className="text-indigo-600 font-black text-xs uppercase tracking-widest hover:underline"
                >
                  Create your first ticket
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    onClick={() => handleSelectTicket(ticket)}
                    className={`group relative bg-white dark:bg-gray-800 p-5 rounded-2xl transition-all cursor-pointer border-2 ${
                      selectedTicket?.id === ticket.id
                        ? "border-indigo-500 shadow-xl shadow-indigo-100 dark:shadow-none"
                        : "border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${getStatusColor(ticket.status)}`}
                          >
                            {ticket.status}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${getPriorityColor(ticket.priority)}`}
                          >
                            {ticket.priority}
                          </span>
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                          {ticket.subject}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                          {ticket.description}
                        </p>
                      </div>
                      <div className="text-right ml-4">
                        <span className="text-[10px] font-bold text-gray-400 block tabular-nums">
                          #{ticket.id}
                        </span>
                        <span className="text-[10px] text-gray-400 block mt-1">
                          {new Date(ticket.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-700/50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                          <Tag size={10} /> {ticket.category || "General"}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 uppercase tracking-tight">
                        View Details{" "}
                        <ChevronLeft size={10} className="rotate-180" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Detail/Form Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              {showNewTicket ? (
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="p-6 border-b border-gray-50 dark:border-gray-700">
                    <h3 className="text-lg font-black tracking-tight">
                      Open New Ticket
                    </h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Submit a request to our team
                    </p>
                  </div>
                  <div className="p-6 space-y-5">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        placeholder="What's happening?"
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 transition-all"
                        value={newTicketData.subject}
                        onChange={(e) =>
                          setNewTicketData({
                            ...newTicketData,
                            subject: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                          Category
                        </label>
                        <select
                          className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500"
                          value={newTicketData.category}
                          onChange={(e) =>
                            setNewTicketData({
                              ...newTicketData,
                              category: e.target.value,
                            })
                          }
                        >
                          <option value="GENERAL">General</option>
                          <option value="TECHNICAL">Technical</option>
                          <option value="BILLING">Billing</option>
                          <option value="ACCOUNT">Account</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                          Priority
                        </label>
                        <select
                          className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500"
                          value={newTicketData.priority}
                          onChange={(e) =>
                            setNewTicketData({
                              ...newTicketData,
                              priority: e.target.value,
                            })
                          }
                        >
                          <option value="LOW">Low</option>
                          <option value="NORMAL">Normal</option>
                          <option value="HIGH">High</option>
                          <option value="URGENT">Urgent</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                        Description
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Provide as much detail as possible..."
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                        value={newTicketData.description}
                        onChange={(e) =>
                          setNewTicketData({
                            ...newTicketData,
                            description: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setShowNewTicket(false)}
                        className="flex-1 py-3.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-500 font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
                      >
                        Discard
                      </button>
                      <button
                        onClick={handleCreateTicket}
                        disabled={submitting}
                        className="flex-[2] py-3.5 rounded-xl bg-indigo-600 text-white font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                      >
                        {submitting ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Send size={16} />
                        )}
                        Dispatch Ticket
                      </button>
                    </div>
                  </div>
                </div>
              ) : selectedTicket ? (
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col max-h-[calc(100vh-160px)]">
                  {/* Detail Header */}
                  <div className="p-6 border-b border-gray-50 dark:border-gray-700">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                            Ticket Details
                          </span>
                          <span className="text-[10px] font-bold text-gray-300">
                            #TRK-{selectedTicket.id}
                          </span>
                        </div>
                        <h2 className="text-xl font-black text-gray-900 dark:text-white leading-tight">
                          {selectedTicket.subject}
                        </h2>
                      </div>
                      <button
                        onClick={() => setSelectedTicket(null)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-400"
                      >
                        <XCircle size={20} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <span className="text-[8px] font-black text-gray-400 uppercase block mb-1">
                          Status
                        </span>
                        <div className="flex items-center gap-1.5 font-bold text-xs">
                          <div
                            className={
                              getStatusColor(selectedTicket.status) +
                              " p-1 rounded-md"
                            }
                          >
                            {getStatusIcon(selectedTicket.status)}
                          </div>
                          {selectedTicket.status}
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <span className="text-[8px] font-black text-gray-400 uppercase block mb-1">
                          Created On
                        </span>
                        <div className="flex items-center gap-1.5 font-bold text-xs text-gray-700 dark:text-gray-200">
                          <Calendar size={14} className="text-gray-400" />
                          {new Date(
                            selectedTicket.created_at,
                          ).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scrollable Chat/Details */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                    <section>
                      <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                        Problem Description
                      </h5>
                      <div className="text-sm text-gray-600 dark:text-gray-300 bg-indigo-50/30 dark:bg-indigo-900/10 p-4 rounded-2xl border border-indigo-50 dark:border-indigo-900/20">
                        {selectedTicket.description}
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        Activity Log{" "}
                        <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[9px]">
                          {comments.length}
                        </span>
                      </h5>

                      {comments.map((comment) => (
                        <div
                          key={comment.id}
                          className={`flex flex-col ${comment.user_id === user?.id ? "items-end" : "items-start"}`}
                        >
                          <div
                            className={`max-w-[90%] p-4 rounded-2xl text-sm ${
                              comment.user_id === user?.id
                                ? "bg-indigo-600 text-white rounded-tr-none"
                                : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-none"
                            }`}
                          >
                            {comment.comment}
                          </div>
                          <span className="text-[9px] font-bold text-gray-400 mt-1 px-1">
                            {comment.user_id === user?.id
                              ? "You"
                              : "Support Agent"}{" "}
                            •{" "}
                            {new Date(comment.created_at).toLocaleTimeString(
                              [],
                              { hour: "2-digit", minute: "2-digit" },
                            )}
                          </span>
                        </div>
                      ))}
                    </section>
                  </div>

                  {/* Comment Input */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                    <div className="relative flex items-center gap-2">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Reply to support..."
                        rows={1}
                        className="w-full bg-white dark:bg-gray-800 border-none rounded-xl px-4 py-3 pr-12 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all resize-none"
                      />
                      <button
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        className="absolute right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md"
                      >
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 border-dashed border-gray-100 dark:border-gray-700 text-center">
                  <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="text-gray-300" size={32} />
                  </div>
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">
                    No Selection
                  </h3>
                  <p className="text-xs text-gray-500">
                    Select a ticket from the list to view the full conversation
                    and status updates.
                  </p>
                </div>
              )}

              {/* Stats Card */}
              {!showNewTicket && (
                <div className="mt-6 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 dark:shadow-none relative overflow-hidden">
                  <div className="relative z-10">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-4">
                      System Overview
                    </h4>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-2xl font-black">
                          {tickets.length}
                        </div>
                        <div className="text-[8px] font-bold uppercase tracking-tighter opacity-70">
                          Total
                        </div>
                      </div>
                      <div className="border-x border-white/10">
                        <div className="text-2xl font-black">
                          {
                            tickets.filter(
                              (t) =>
                                t.status === "OPEN" ||
                                t.status === "IN_PROGRESS",
                            ).length
                          }
                        </div>
                        <div className="text-[8px] font-bold uppercase tracking-tighter opacity-70">
                          Active
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-black">
                          {
                            tickets.filter((t) => t.status === "RESOLVED")
                              .length
                          }
                        </div>
                        <div className="text-[8px] font-bold uppercase tracking-tighter opacity-70">
                          Solved
                        </div>
                      </div>
                    </div>
                  </div>
                  <MessageCircle
                    className="absolute -bottom-4 -right-4 text-white/10"
                    size={100}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
        }
      `}</style>
    </div>
  );
}
