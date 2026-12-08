import React, { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Award,
  BookMarked,
  BookOpen,
  Cloud,
  Database,
  Download,
  Flame,
  GraduationCap,
  Languages,
  LayoutDashboard,
  Palette,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_VOCABULARY } from '../data/curriculumIndex';
import { AuthModal } from './AuthModal';

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const {
    state,
    user,
    cloudStatus,
    toggleToneColors,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useLearning();
  const [showDataModal, setShowDataModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<string>('');

  const dueCount = useMemo(() => {
    const now = Date.now();
    return ALL_VOCABULARY.filter((w) => {
      const p = state.words[w.id];
      return p && p.nextReviewAt <= now;
    }).length;
  }, [state.words]);

  const handleCopyBackup = () => {
    const json = exportProgressJson();
    navigator.clipboard?.writeText(json);
    setImportText(json);
    setImportStatus('Đã sao chép dữ liệu tiến độ vào bộ nhớ tạm!');
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsklearn-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    if (!importText.trim()) return;
    const ok = importProgressJson(importText);
    setImportStatus(
      ok
        ? 'Khôi phục dữ liệu học tập thành công!'
        : 'Dữ liệu JSON không hợp lệ, vui lòng kiểm tra lại.'
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="app-header">
        <div className="header-inner">
          <NavLink to="/" className="brand-lockup">
            <div className="brand-seal">汉</div>
            <div>
              <div
                className="font-display"
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.01em',
                }}
              >
                Hán Ngữ Thư Phòng
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 500 }}>
                Hệ thống Giáo trình HSK 3.0 Chuyên sâu
              </div>
            </div>
          </NavLink>

          <nav className="nav-links" aria-label="Điều hướng chính">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <LayoutDashboard size={15} />
              Tủ sách Dashboard
            </NavLink>
            <NavLink
              to="/courses/new-hsk-1"
              className={({ isActive }) =>
                `nav-link ${
                  isActive || location.pathname.startsWith('/lesson/') ? 'active' : ''
                }`
              }
            >
              <BookMarked size={15} />
              Sách New HSK 1
            </NavLink>
            <NavLink
              to="/vocabulary"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <BookOpen size={15} />
              Từ vựng & Gõ chữ
            </NavLink>
            <NavLink
              to="/grammar"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <GraduationCap size={15} />
              Ngữ pháp
            </NavLink>
            <NavLink
              to="/practice"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Sparkles size={15} />
              Ôn tập SRS
              {dueCount > 0 && <span className="nav-badge">{dueCount}</span>}
            </NavLink>
            <NavLink
              to="/foundation"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Languages size={15} />
              Ngữ âm
            </NavLink>
          </nav>

          <div className="header-stats">
            {!isLanding && (
              <button
                className="stat-pill"
                onClick={toggleToneColors}
                style={{
                  cursor: 'pointer',
                  borderColor: state.showToneColors
                    ? 'var(--cinnabar-border)'
                    : 'var(--border-light)',
                  color: state.showToneColors ? 'var(--cinnabar)' : 'var(--text-muted)',
                }}
                title="Bật/tắt mã màu 4 thanh điệu Pinyin"
              >
                <Palette size={14} />
              </button>
            )}

            <div className="stat-pill" title="Chuỗi ngày học liên tiếp & Điểm kinh nghiệm">
              <Flame size={14} color="var(--cinnabar)" />
              <span>{state.streakDays}</span>
              <span style={{ color: 'var(--border-strong)' }}>|</span>
              <Award size={14} color="var(--amber)" />
              <span>{state.xp} XP</span>
            </div>

            <button
              className="stat-pill"
              onClick={() => setShowAuthModal(true)}
              style={{
                cursor: 'pointer',
                borderColor: user ? 'var(--jade-border)' : 'var(--cinnabar-border)',
                background: user ? 'var(--jade-soft)' : 'var(--bg-elevated)',
                color: user ? 'var(--jade)' : 'var(--cinnabar)',
              }}
              title="Đăng nhập & đồng bộ tiến độ đám mây Supabase"
            >
              <Cloud size={14} />
              <span>
                {user
                  ? cloudStatus === 'syncing'
                    ? 'Đồng bộ...'
                    : `${user.user_metadata?.display_name || user.email?.split('@')[0] || 'Cloud'} ✓`
                  : 'Đăng nhập'}
              </span>
            </button>

            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setImportStatus('');
                setShowDataModal(true);
              }}
              title="Sao lưu & Khôi phục JSON"
            >
              <Database size={15} />
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border-light)',
          background: 'var(--bg-subtle)',
          padding: '26px 24px',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            fontSize: '13px',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--text-ink)' }}>
              Hán Ngữ Thư Phòng · HSKLearn
            </strong>{' '}
            — Nền tảng học từ vựng, chữ Hán, ngữ pháp & ôn luyện SRS đa giáo trình.
          </div>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <span>Thanh 1: Đỏ chu sa</span>
            <span>·</span>
            <span>Thanh 2: Ngọc bích</span>
            <span>·</span>
            <span>Thanh 3: Lam chàm</span>
            <span>·</span>
            <span>Thanh 4: Tím mặc</span>
          </div>
        </div>
      </footer>

      {showDataModal && (
        <div className="modal-backdrop" onClick={() => setShowDataModal(false)}>
          <div
            className="modal-panel"
            style={{ maxWidth: '540px', padding: '24px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '14px',
              }}
            >
              <h3 className="font-display" style={{ margin: 0, fontSize: '20px' }}>
                Quản lý & Sao lưu Tiến độ Học tập
              </h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowDataModal(false)}>
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: 0 }}>
              Ngoài tính năng đồng bộ đám mây Supabase, bạn có thể xuất tệp JSON để lưu trữ ngoại tuyến hoặc khôi phục thủ công bất cứ lúc nào.
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <button className="btn btn-primary btn-sm" onClick={handleDownloadBackup}>
                <Download size={14} /> Tải tệp JSON sao lưu
              </button>
              <button className="btn btn-outline btn-sm" onClick={handleCopyBackup}>
                Sao chép JSON
              </button>
              <button
                className="btn btn-outline btn-sm"
                style={{ color: 'var(--cinnabar)', marginLeft: 'auto' }}
                onClick={() => {
                  if (
                    window.confirm(
                      'Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập về ban đầu?'
                    )
                  ) {
                    resetProgress();
                    setImportStatus('Đã đặt lại tiến độ về mặc định.');
                  }
                }}
              >
                <RotateCcw size={14} /> Đặt lại tiến độ
              </button>
            </div>

            <textarea
              rows={5}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Dán nội dung JSON sao lưu vào đây để khôi phục..."
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid var(--border-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                marginBottom: '10px',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12.5px', color: 'var(--jade)', fontWeight: 600 }}>
                {importStatus}
              </span>
              <button className="btn btn-jade btn-sm" onClick={handleImport}>
                <Upload size={14} /> Khôi phục từ JSON
              </button>
            </div>
          </div>
        </div>
      )}

      <AuthModal open={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
};
