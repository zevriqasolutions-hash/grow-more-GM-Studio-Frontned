import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FileText,
  FolderTree,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import { logoutAdmin } from '../../store/slices/authSlice';
import '../../styles/admin.css';

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { admin } = useSelector((state) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const canManageAdmins = admin?.role === 'super_admin' || admin?.role === 'admin';

  const navItems = [
    { label: 'Overview', to: '/admin', end: true, icon: LayoutDashboard },
    { label: 'Categories', to: '/admin/categories', icon: Layers },
    { label: 'Subcategories', to: '/admin/subcategories', icon: FolderTree },
    { label: 'Category Data', to: '/admin/content', icon: Video },
    { label: 'Website CMS', to: '/admin/cms', icon: FileText },
    ...(canManageAdmins ? [{ label: 'Admin Users', to: '/admin/users', icon: Users }] : []),
    { label: 'Account Security', to: '/admin/security', icon: ShieldCheck },
  ];

  const handleLogout = async () => {
    await dispatch(logoutAdmin());
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-logo">Grow More</div>
          <span className="admin-sidebar-tag">Admin &amp; Website CMS</span>
        </div>

        <nav className="admin-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-pill">
            <div className="admin-user-name">{admin?.name || 'Admin'}</div>
            <div className="admin-user-role">{admin?.role?.replace('_', ' ')}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="admin-btn admin-btn-secondary"
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <span style={{ fontSize: 13.5, color: 'rgba(255,252,201,0.72)' }}>
              Studio Content &amp; Platform Administration
            </span>
          </div>

          <div className="admin-actions-row">
            <span className="admin-badge admin-badge-muted">{admin?.email}</span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
