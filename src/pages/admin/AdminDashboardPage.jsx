import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, FolderTree, Layers, Video } from 'lucide-react';
import { toast } from 'sonner';
import { fetchCmsOverview } from '../../store/slices/cmsSlice';

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const { overview, loading, error } = useSelector((state) => state.cms);
  const { admin } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCmsOverview());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const stats = overview?.stats || {};
  const recentLogs = overview?.recentLogs || [];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Welcome back, {admin?.name || 'Admin'}</h1>
          <p className="admin-page-subtitle">
            Manage categories, subcategories, category content items, and website CMS pages.
          </p>
        </div>

        <div className="admin-actions-row">
          <Link to="/admin/content" className="admin-btn admin-btn-primary">
            <Video size={16} />
            <span>Manage Content</span>
          </Link>
          <Link to="/admin/cms" className="admin-btn admin-btn-secondary">
            <FileText size={16} />
            <span>Edit Website CMS</span>
          </Link>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-label">Categories</div>
          <div className="admin-stat-value">{loading ? '—' : stats.totalCategories ?? 0}</div>
          <div className="admin-stat-meta">{stats.activeCategories ?? 0} active disciplines</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Subcategories</div>
          <div className="admin-stat-value">{loading ? '—' : stats.totalSubcategories ?? 0}</div>
          <div className="admin-stat-meta">Nested category taxonomy</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Category Content Items</div>
          <div className="admin-stat-value">{loading ? '—' : stats.totalItems ?? 0}</div>
          <div className="admin-stat-meta">
            {stats.publishedItems ?? 0} published · {stats.draftItems ?? 0} draft
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Website CMS Pages</div>
          <div className="admin-stat-value">{loading ? '—' : stats.totalPages ?? 0}</div>
          <div className="admin-stat-meta">{stats.publishedPages ?? 0} published</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Active Admins</div>
          <div className="admin-stat-value">{loading ? '—' : stats.activeAdmins ?? 0}</div>
          <div className="admin-stat-meta">Role-based access enabled</div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <Link to="/admin/categories" className="admin-card" style={{ display: 'block' }}>
          <div className="admin-actions-row" style={{ justifyContent: 'space-between' }}>
            <Layers size={20} color="#FFF229" />
            <ArrowRight size={16} />
          </div>
          <h3 style={{ margin: '14px 0 6px', fontSize: 16, color: '#fff' }}>Categories</h3>
          <p style={{ fontSize: 13, color: 'rgba(255,252,201,0.65)', lineHeight: 1.45 }}>
            View creative disciplines, themes, sort order, and linked item counts.
          </p>
        </Link>

        <Link to="/admin/subcategories" className="admin-card" style={{ display: 'block' }}>
          <div className="admin-actions-row" style={{ justifyContent: 'space-between' }}>
            <FolderTree size={20} color="#FFF229" />
            <ArrowRight size={16} />
          </div>
          <h3 style={{ margin: '14px 0 6px', fontSize: 16, color: '#fff' }}>Subcategories</h3>
          <p style={{ fontSize: 13, color: 'rgba(255,252,201,0.65)', lineHeight: 1.45 }}>
            Create, edit, activate, and organize subcategories under each parent category.
          </p>
        </Link>

        <Link to="/admin/content" className="admin-card" style={{ display: 'block' }}>
          <div className="admin-actions-row" style={{ justifyContent: 'space-between' }}>
            <Video size={20} color="#FFF229" />
            <ArrowRight size={16} />
          </div>
          <h3 style={{ margin: '14px 0 6px', fontSize: 16, color: '#fff' }}>
            Category Data Management
          </h3>
          <p style={{ fontSize: 13, color: 'rgba(255,252,201,0.65)', lineHeight: 1.45 }}>
            Create, filter, publish, and manage films, stills, CGI, social, and VR entries.
          </p>
        </Link>

        <Link to="/admin/cms" className="admin-card" style={{ display: 'block' }}>
          <div className="admin-actions-row" style={{ justifyContent: 'space-between' }}>
            <FileText size={20} color="#FFF229" />
            <ArrowRight size={16} />
          </div>
          <h3 style={{ margin: '14px 0 6px', fontSize: 16, color: '#fff' }}>Website CMS</h3>
          <p style={{ fontSize: 13, color: 'rgba(255,252,201,0.65)', lineHeight: 1.45 }}>
            Edit Home, About, Services, Contact, Manifesto, navigation, and global settings.
          </p>
        </Link>
      </div>

      <div className="admin-card">
        <div className="admin-page-header" style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: 17, margin: 0, color: '#fff' }}>Recent Audit Activity</h2>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Resource</th>
                <th>Actor</th>
                <th>IP</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'rgba(255,252,201,0.55)' }}>
                    No audit activity recorded yet.
                  </td>
                </tr>
              ) : (
                recentLogs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <span className="admin-badge admin-badge-muted">{log.action}</span>
                    </td>
                    <td>
                      {log.resourceType}
                      {log.resourceId ? ` #${log.resourceId}` : ''}
                    </td>
                    <td>{log.adminName}</td>
                    <td>{log.ipAddress || '—'}</td>
                    <td>{new Date(log.createdAt).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
