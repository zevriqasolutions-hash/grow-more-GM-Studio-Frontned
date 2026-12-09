import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { fetchCategories } from '../../store/slices/categoriesSlice';

export default function AdminCategoriesPage() {
  const dispatch = useDispatch();
  const { items: categories, loading, error } = useSelector((state) => state.categories);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [themeFilter, setThemeFilter] = useState('');

  useEffect(() => {
    dispatch(
      fetchCategories({
        search: search || undefined,
        status: statusFilter || undefined,
        theme: themeFilter || undefined,
      })
    );
  }, [dispatch, search, statusFilter, themeFilter]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Categories</h1>
          <p className="admin-page-subtitle">
            Browse website categories, themes, ordering, and linked content counts.
          </p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 340 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(255,252,201,0.45)',
              }}
            />
            <input
              type="text"
              className="admin-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search category name or slug..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-select"
            style={{ width: 150 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            className="admin-select"
            style={{ width: 150 }}
            value={themeFilter}
            onChange={(e) => setThemeFilter(e.target.value)}
          >
            <option value="">All Themes</option>
            <option value="dark">Dark</option>
            <option value="ivory">Ivory</option>
            <option value="wisteria">Wisteria</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Name</th>
                <th>Slug</th>
                <th>Theme</th>
                <th>Subcategories</th>
                <th>Items</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center' }}>
                    Loading categories...
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'rgba(255,252,201,0.55)' }}>
                    No categories found.
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id}>
                    <td>{cat.sortOrder}</td>
                    <td>
                      <div style={{ fontWeight: 600, color: '#fff' }}>{cat.name}</div>
                      {cat.description && (
                        <div
                          style={{
                            fontSize: 12,
                            color: 'rgba(255,252,201,0.55)',
                            maxWidth: 340,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {cat.description}
                        </div>
                      )}
                    </td>
                    <td>
                      <code>{cat.slug}</code>
                    </td>
                    <td>
                      <span className="admin-badge admin-badge-muted">{cat.theme}</span>
                    </td>
                    <td>{cat.subcategoryCount}</td>
                    <td>{cat.itemCount}</td>
                    <td>
                      <span
                        className={`admin-badge ${
                          cat.status === 'active' ? 'admin-badge-success' : 'admin-badge-warning'
                        }`}
                      >
                        {cat.status}
                      </span>
                    </td>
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
