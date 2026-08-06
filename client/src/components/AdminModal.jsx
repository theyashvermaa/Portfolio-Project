import React, { useState } from 'react';
import { X, ShieldCheck, Trash2, Mail, RefreshCw } from 'lucide-react';

const AdminModal = ({ isOpen, onClose, onShowToast }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('yash_verma_admin_2026');
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        onShowToast({ show: true, type: 'success', message: 'Admin authenticated successfully!' });
        fetchMessages(data.token);
      } else {
        onShowToast({ show: true, type: 'error', message: data.message || 'Login failed' });
      }
    } catch (err) {
      onShowToast({ show: true, type: 'error', message: 'Auth server error' });
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (jwtToken = token) => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        headers: { Authorization: `Bearer ${jwtToken}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setMessages(data.data || []);
      }
    } catch (err) {
      onShowToast({ show: true, type: 'error', message: 'Failed to fetch contact messages' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onShowToast({ show: true, type: 'success', message: 'Message deleted' });
        fetchMessages();
      }
    } catch (err) {
      onShowToast({ show: true, type: 'error', message: 'Delete failed' });
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
    setMessages([]);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-[#F4E2BB]/60 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-[#29221F] text-slate-400 hover:text-[#FDF0D5] border border-[#4A423D]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-[#4A423D]">
          <ShieldCheck className="w-6 h-6 text-[#FDF0D5]" />
          <h3 className="text-xl font-bold text-white">Admin Dashboard Portal</h3>
        </div>

        {!token ? (
          <form onSubmit={handleLogin} className="space-y-4 my-6">
            <p className="text-xs text-slate-400">
              Demo Admin Credentials: Username <code className="text-[#FDF0D5]">admin</code>, Password <code className="text-[#FDF0D5]">yash_verma_admin_2026</code>
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#4A423D] text-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#4A423D] text-white text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FDF0D5] via-[#F4E2BB] to-[#E6D3A7] text-[#09090B] font-extrabold text-sm transition-colors shadow-md"
            >
              {loading ? 'Authenticating...' : 'Login as Admin'}
            </button>
          </form>
        ) : (
          <div className="space-y-6 my-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#FDF0D5] font-semibold">
                JWT Authenticated Session
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchMessages()}
                  className="p-2 rounded-lg bg-[#29221F] border border-[#4A423D] text-slate-300 hover:text-white"
                  title="Refresh messages"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg bg-[#29221F] border border-[#4A423D] text-rose-400 text-xs"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FDF0D5]" /> Contact Messages ({messages.length})
              </h4>

              {messages.length === 0 ? (
                <p className="text-xs text-slate-400 font-mono py-6 text-center">
                  No contact messages received yet.
                </p>
              ) : (
                messages.map((msg) => (
                  <div key={msg._id} className="p-4 rounded-xl bg-[#09090B] border border-[#4A423D] space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-sm font-bold text-white">{msg.name}</div>
                        <div className="text-xs text-[#FDF0D5] font-mono">{msg.email}</div>
                      </div>
                      <button
                        onClick={() => handleDelete(msg._id)}
                        className="p-1.5 rounded-lg bg-rose-950/60 text-rose-400 hover:bg-rose-900/80 border border-rose-800/40"
                        title="Delete Message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs font-semibold text-[#F4E2BB]">{msg.subject}</div>
                    <p className="text-xs text-slate-300 font-light">{msg.message}</p>
                    <div className="text-[10px] text-slate-500 font-mono pt-1">
                      Received: {new Date(msg.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminModal;
