import React, { useState } from 'react';
import { CheckCircle2, Cloud, LogIn, LogOut, RefreshCw, UserPlus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLearning } from '../context/LearningContext';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose }) => {
  const { user, cloudStatus, lastCloudSyncAt, syncNowWithCloud, signOutCloud } = useLearning();
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      if (tab === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: displayName.trim() || email.split('@')[0],
            },
          },
        });
        if (error) {
          setMessage({ type: 'err', text: error.message });
        } else if (data.session) {
          setMessage({
            type: 'ok',
            text: 'Đăng ký & đăng nhập thành công! Tiến độ học đang được đồng bộ lên Supabase.',
          });
        } else {
          setMessage({
            type: 'ok',
            text: 'Đăng ký thành công! Vui lòng kiểm tra hộp thư email để bấm xác nhận tài khoản rồi đăng nhập.',
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setMessage({
            type: 'err',
            text:
              error.message === 'Invalid login credentials'
                ? 'Email hoặc mật khẩu chưa đúng, vui lòng kiểm tra lại.'
                : error.message,
          });
        } else {
          setMessage({
            type: 'ok',
            text: 'Đăng nhập thành công! Đã kết nối đồng bộ đám mây.',
          });
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        style={{ maxWidth: '480px', padding: '26px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cloud size={20} color="var(--cinnabar)" />
            <h3 className="font-display" style={{ margin: 0, fontSize: '21px' }}>
              Đồng Bộ Đám Mây Supabase
            </h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {user ? (
          <div>
            <div
              style={{
                padding: '16px',
                borderRadius: '10px',
                background: 'var(--jade-soft)',
                border: '1px solid var(--jade-border)',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--jade)', marginBottom: '4px' }}>
                <CheckCircle2 size={16} /> Đang kết nối tài khoản học viên
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-ink)' }}>
                {user.user_metadata?.display_name || user.email}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{user.email}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Trạng thái:{' '}
                <strong>
                  {cloudStatus === 'syncing'
                    ? 'Đang đồng bộ lên Supabase...'
                    : cloudStatus === 'synced'
                    ? 'Đã đồng bộ an toàn ✓'
                    : cloudStatus === 'error'
                    ? 'Lỗi kết nối tạm thời'
                    : 'Sẵn sàng'}
                </strong>
                {lastCloudSyncAt && (
                  <span>
                    {' '}
                    · Lần cuối: {new Date(lastCloudSyncAt).toLocaleTimeString('vi-VN')}
                  </span>
                )}
              </div>
            </div>

            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: 0 }}>
              Mọi từ vựng SRS, chủ điểm ngữ pháp, điểm bài tập và lịch sử luyện phát âm của bạn được hợp nhất thông minh và đồng bộ tự động giữa máy tính & điện thoại.
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '18px' }}>
              <button
                className="btn btn-jade btn-sm"
                onClick={() => syncNowWithCloud()}
                disabled={cloudStatus === 'syncing'}
              >
                <RefreshCw size={14} /> Đồng bộ ngay bây giờ
              </button>
              <button
                className="btn btn-outline btn-sm"
                style={{ color: 'var(--cinnabar)' }}
                onClick={async () => {
                  await signOutCloud();
                  onClose();
                }}
              >
                <LogOut size={14} /> Đăng xuất
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '14px' }}>
              Đăng nhập hoặc tạo tài khoản miễn phí để lưu trữ tiến độ học HSK 1 trên PostgreSQL Cloud và học tiếp liền mạch trên mọi thiết bị.
            </p>

            {/* Sign In / Sign Up Switch */}
            <div
              style={{
                display: 'flex',
                background: 'var(--bg-subtle)',
                padding: '3px',
                borderRadius: '7px',
                marginBottom: '16px',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setTab('signin');
                  setMessage(null);
                }}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '5px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  background: tab === 'signin' ? 'var(--bg-elevated)' : 'transparent',
                  color: tab === 'signin' ? 'var(--cinnabar)' : 'var(--text-secondary)',
                }}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('signup');
                  setMessage(null);
                }}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '5px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  background: tab === 'signup' ? 'var(--bg-elevated)' : 'transparent',
                  color: tab === 'signup' ? 'var(--cinnabar)' : 'var(--text-secondary)',
                }}
              >
                Đăng ký tài khoản mới
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tab === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '4px' }}>
                    Tên hiển thị của bạn
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Minh Tinh"
                    className="select-filter"
                    style={{ width: '100%' }}
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '4px' }}>
                  Địa chỉ Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@email.com"
                  className="select-filter"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '4px' }}>
                  Mật khẩu (tối thiểu 6 ký tự)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="select-filter"
                  style={{ width: '100%' }}
                />
              </div>

              {message && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 500,
                    background: message.type === 'ok' ? 'var(--jade-soft)' : 'var(--cinnabar-soft)',
                    color: message.type === 'ok' ? 'var(--jade)' : 'var(--cinnabar)',
                    border: `1px solid ${message.type === 'ok' ? 'var(--jade-border)' : 'var(--cinnabar-border)'}`,
                  }}
                >
                  {message.text}
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '4px' }}>
                {tab === 'signin' ? <LogIn size={15} /> : <UserPlus size={15} />}
                {loading
                  ? 'Đang xử lý...'
                  : tab === 'signin'
                  ? 'Đăng nhập & Đồng bộ ngay'
                  : 'Tạo tài khoản & Lưu tiến độ'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
