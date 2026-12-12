import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Save, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal';
import {
  finalizeRouteSlug,
  moderatePageKeyInput,
  moderateRouteSlugInput,
  validatePageKey,
  validateRouteSlug,
} from '../../utils/slugValidation';
import {
  clearCmsError,
  deleteCmsPage,
  fetchCmsPages,
  fetchSiteSettings,
  saveCmsPage,
  saveSiteSetting,
} from '../../store/slices/cmsSlice';

export default function AdminWebsiteCmsPage() {
  const dispatch = useDispatch();
  const { pages, settings, loading, saving, error } = useSelector((state) => state.cms);
  const { admin } = useSelector((state) => state.auth);

  const canEditPages = ['super_admin', 'admin', 'editor'].includes(admin?.role);
  const canEditSettings = ['super_admin', 'admin'].includes(admin?.role);

  const [activeTab, setActiveTab] = useState('pages');
  const [selectedPageKey, setSelectedPageKey] = useState('home');
  const [pageForm, setPageForm] = useState({
    title: '',
    slug: '',
    theme: 'dark',
    status: 'published',
    seoTitle: '',
    seoDescription: '',
    contentText: '{}',
  });
  const [newPageModal, setNewPageModal] = useState(false);
  const [deletePageTarget, setDeletePageTarget] = useState(null);
  const [newPageKey, setNewPageKey] = useState('');
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [routeSlugError, setRouteSlugError] = useState('');
  const [newPageKeyError, setNewPageKeyError] = useState('');
  const [newPageSlugError, setNewPageSlugError] = useState('');

  // Site info state
  const [siteInfo, setSiteInfo] = useState({
    brandName: 'Grow More',
    copyright: '©Grow More 2026',
    emailsText: '',
    phonesText: '',
    instagram: '',
    facebook: '',
    x: '',
    linkedIn: '',
    vimeo: '',
    typeformUrl: '',
    offices: [{ label: 'Saudi Arabia', address: '' }],
  });

  // Navigation links state
  const [navLinks, setNavLinks] = useState([]);

  useEffect(() => {
    dispatch(fetchCmsPages());
    dispatch(fetchSiteSettings());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const currentPage = useMemo(
    () => pages.find((p) => p.pageKey === selectedPageKey) || pages[0] || null,
    [pages, selectedPageKey]
  );

  useEffect(() => {
    if (currentPage) {
      setSelectedPageKey(currentPage.pageKey);
      setRouteSlugError('');
      setPageForm({
        title: currentPage.title || '',
        slug: currentPage.slug || '',
        theme: currentPage.theme || 'dark',
        status: currentPage.status || 'published',
        seoTitle: currentPage.seoTitle || '',
        seoDescription: currentPage.seoDescription || '',
        contentText: JSON.stringify(currentPage.content || {}, null, 2),
      });
    }
  }, [currentPage]);

  useEffect(() => {
    const infoSetting = settings.find((s) => s.settingKey === 'site_info');
    if (infoSetting?.value) {
      const v = infoSetting.value;
      setSiteInfo({
        brandName: v.brandName || '',
        copyright: v.copyright || '',
        emailsText: Array.isArray(v.emails) ? v.emails.join(', ') : '',
        phonesText: Array.isArray(v.phones) ? v.phones.join(', ') : '',
        instagram: v.socialLinks?.instagram || '',
        facebook: v.socialLinks?.facebook || '',
        x: v.socialLinks?.x || '',
        linkedIn: v.socialLinks?.linkedIn || '',
        vimeo: v.socialLinks?.vimeo || '',
        typeformUrl: v.socialLinks?.typeformUrl || '',
        offices: Array.isArray(v.offices) && v.offices.length > 0
          ? v.offices
          : [{ label: '', address: '' }],
      });
    }

    const navSetting = settings.find((s) => s.settingKey === 'navigation');
    if (navSetting?.value?.links) {
      setNavLinks(navSetting.value.links);
    }
  }, [settings]);

  const handleSavePage = async (e) => {
    e.preventDefault();
    dispatch(clearCmsError());

    const slugCheck = validateRouteSlug(pageForm.slug);
    if (!slugCheck.valid) {
      setRouteSlugError(slugCheck.error);
      toast.warning(slugCheck.error);
      return;
    }
    setRouteSlugError('');
    setPageForm((prev) => ({ ...prev, slug: slugCheck.value }));

    let parsedContent;
    try {
      parsedContent = JSON.parse(pageForm.contentText);
    } catch {
      toast.warning('Page Content JSON is invalid. Please check syntax.');
      return;
    }

    const action = await dispatch(
      saveCmsPage({
        pageKey: selectedPageKey,
        payload: {
          title: pageForm.title.trim(),
          slug: slugCheck.value,
          theme: pageForm.theme,
          status: pageForm.status,
          seoTitle: pageForm.seoTitle.trim() || null,
          seoDescription: pageForm.seoDescription.trim() || null,
          content: parsedContent,
        },
      })
    );

    if (!action.error) {
      toast.success(`Saved CMS page "${pageForm.title}".`);
    } else {
      toast.error(action.payload?.message || 'Failed to save CMS page.');
    }
  };

  const handleCreateCustomPage = async (e) => {
    e.preventDefault();

    const keyCheck = validatePageKey(newPageKey);
    if (!keyCheck.valid) {
      setNewPageKeyError(keyCheck.error);
      toast.warning(keyCheck.error);
      return;
    }
    setNewPageKeyError('');

    const slugCheck = validateRouteSlug(newPageSlug);
    if (!slugCheck.valid) {
      setNewPageSlugError(slugCheck.error);
      toast.warning(slugCheck.error);
      return;
    }
    setNewPageSlugError('');

    const action = await dispatch(
      saveCmsPage({
        pageKey: keyCheck.value,
        payload: {
          title: newPageTitle.trim(),
          slug: slugCheck.value,
          theme: 'dark',
          status: 'draft',
          seoTitle: newPageTitle.trim(),
          seoDescription: '',
          content: { heading: newPageTitle.trim(), paragraphs: [] },
        },
      })
    );
    if (!action.error) {
      setSelectedPageKey(keyCheck.value);
      setNewPageModal(false);
      setNewPageKey('');
      setNewPageTitle('');
      setNewPageSlug('');
      toast.success('Custom CMS page created.');
    } else {
      toast.error(action.payload?.message || 'Failed to create CMS page.');
    }
  };

  const handleConfirmDeletePage = async () => {
    if (!deletePageTarget) return;
    const action = await dispatch(deleteCmsPage(deletePageTarget));
    if (!action.error) {
      toast.success(`Deleted page "${deletePageTarget}".`);
      setDeletePageTarget(null);
      setSelectedPageKey('home');
    } else {
      toast.error(action.payload?.message || 'Failed to delete CMS page.');
    }
  };

  const handleSaveSiteInfo = async (e) => {
    e.preventDefault();
    const payload = {
      label: 'Global Site Information',
      groupName: 'general',
      value: {
        brandName: siteInfo.brandName.trim(),
        copyright: siteInfo.copyright.trim(),
        emails: siteInfo.emailsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        phones: siteInfo.phonesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        socialLinks: {
          instagram: siteInfo.instagram.trim(),
          facebook: siteInfo.facebook.trim(),
          x: siteInfo.x.trim(),
          linkedIn: siteInfo.linkedIn.trim(),
          vimeo: siteInfo.vimeo.trim(),
          typeformUrl: siteInfo.typeformUrl.trim(),
        },
        offices: siteInfo.offices.filter((o) => o.label.trim() || o.address.trim()),
      },
    };
    const action = await dispatch(saveSiteSetting({ settingKey: 'site_info', payload }));
    if (!action.error) {
      toast.success('Global site settings updated.');
    } else {
      toast.error(action.payload?.message || 'Failed to update global site settings.');
    }
  };

  const handleSaveNavigation = async (e) => {
    e.preventDefault();
    const payload = {
      label: 'Primary Navigation Links',
      groupName: 'navigation',
      value: {
        links: navLinks.map((link, idx) => ({
          label: link.label.trim(),
          to: link.to.trim(),
          sortOrder: Number(link.sortOrder) || idx + 1,
          active: Boolean(link.active),
        })),
      },
    };
    const action = await dispatch(saveSiteSetting({ settingKey: 'navigation', payload }));
    if (!action.error) {
      toast.success('Navigation links updated.');
    } else {
      toast.error(action.payload?.message || 'Failed to update navigation links.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Website CMS</h1>
          <p className="admin-page-subtitle">
            Manage all website pages, SEO metadata, structured page content, navigation, and global brand settings.
          </p>
        </div>

        {canEditPages && activeTab === 'pages' && (
          <button
            type="button"
            onClick={() => setNewPageModal(true)}
            className="admin-btn admin-btn-primary"
          >
            <Plus size={16} />
            <span>New CMS Page</span>
          </button>
        )}
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab ${activeTab === 'pages' ? 'active' : ''}`}
          onClick={() => setActiveTab('pages')}
        >
          Pages &amp; Sections ({pages.length})
        </button>
        <button
          type="button"
          className={`admin-tab ${activeTab === 'site_info' ? 'active' : ''}`}
          onClick={() => setActiveTab('site_info')}
        >
          Global Site Info &amp; Socials
        </button>
        <button
          type="button"
          className={`admin-tab ${activeTab === 'navigation' ? 'active' : ''}`}
          onClick={() => setActiveTab('navigation')}
        >
          Navigation Menu
        </button>
      </div>

      {activeTab === 'pages' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 270px) 1fr',
            gap: 20,
            alignItems: 'start',
          }}
        >
          <div className="admin-card" style={{ padding: 14 }}>
            <div
              style={{
                fontSize: 12,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#9f9bbc',
                marginBottom: 10,
                padding: '0 6px',
              }}
            >
              Website Pages
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {loading && pages.length === 0 ? (
                <div style={{ padding: 8, fontSize: 13 }}>Loading pages...</div>
              ) : (
                pages.map((p) => (
                  <button
                    key={p.pageKey}
                    type="button"
                    onClick={() => setSelectedPageKey(p.pageKey)}
                    className={`admin-nav-link ${
                      selectedPageKey === p.pageKey ? 'active' : ''
                    }`}
                    style={{ width: '100%', justifyContent: 'space-between', textAlign: 'left' }}
                  >
                    <span>{p.title}</span>
                    <span style={{ fontSize: 11, opacity: 0.7 }}>{p.status}</span>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="admin-card">
            {currentPage ? (
              <form onSubmit={handleSavePage}>
                <div className="admin-page-header" style={{ marginBottom: 18 }}>
                  <div>
                    <h2 style={{ fontSize: 18, color: '#fff', margin: 0 }}>
                      Editing: {currentPage.title}
                    </h2>
                    <span style={{ fontSize: 12, color: '#9f9bbc' }}>
                      Key: <code>{currentPage.pageKey}</code>
                    </span>
                  </div>
                  {canEditSettings &&
                    !['home', 'about', 'services', 'contact', 'manifesto'].includes(
                      currentPage.pageKey
                    ) && (
                      <button
                        type="button"
                        onClick={() => setDeletePageTarget(currentPage.pageKey)}
                        className="admin-btn admin-btn-danger admin-btn-sm"
                      >
                        <Trash2 size={13} />
                        <span>Delete Page</span>
                      </button>
                    )}
                </div>

                <div className="admin-form-grid">
                  <div className="admin-form-group">
                    <label className="admin-label">Page Title *</label>
                    <input
                      className="admin-input"
                      required
                      disabled={!canEditPages}
                      value={pageForm.title}
                      onChange={(e) => setPageForm({ ...pageForm, title: e.target.value })}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-label">Route Slug *</label>
                    <input
                      className="admin-input"
                      required
                      disabled={!canEditPages}
                      value={pageForm.slug}
                      onChange={(e) => {
                        const moderated = moderateRouteSlugInput(e.target.value);
                        setPageForm({ ...pageForm, slug: moderated });
                        if (routeSlugError) {
                          const check = validateRouteSlug(moderated);
                          setRouteSlugError(check.valid ? '' : check.error);
                        }
                      }}
                      onBlur={() => {
                        const finalized = finalizeRouteSlug(pageForm.slug);
                        setPageForm((prev) => ({ ...prev, slug: finalized }));
                        const check = validateRouteSlug(finalized);
                        setRouteSlugError(check.valid ? '' : check.error);
                      }}
                      style={routeSlugError ? { borderColor: '#ff8b91' } : undefined}
                    />
                    {routeSlugError && (
                      <span style={{ fontSize: 12, color: '#ff8b91' }}>{routeSlugError}</span>
                    )}
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-label">Theme</label>
                    <select
                      className="admin-select"
                      disabled={!canEditPages}
                      value={pageForm.theme}
                      onChange={(e) => setPageForm({ ...pageForm, theme: e.target.value })}
                    >
                      <option value="dark">Dark</option>
                      <option value="ivory">Ivory</option>
                      <option value="wisteria">Wisteria</option>
                    </select>
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-label">Publication Status</label>
                    <select
                      className="admin-select"
                      disabled={!canEditPages}
                      value={pageForm.status}
                      onChange={(e) => setPageForm({ ...pageForm, status: e.target.value })}
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="admin-form-group full">
                    <label className="admin-label">SEO Title</label>
                    <input
                      className="admin-input"
                      disabled={!canEditPages}
                      value={pageForm.seoTitle}
                      onChange={(e) => setPageForm({ ...pageForm, seoTitle: e.target.value })}
                    />
                  </div>

                  <div className="admin-form-group full">
                    <label className="admin-label">SEO Meta Description</label>
                    <textarea
                      className="admin-textarea"
                      style={{ minHeight: 70 }}
                      disabled={!canEditPages}
                      value={pageForm.seoDescription}
                      onChange={(e) =>
                        setPageForm({ ...pageForm, seoDescription: e.target.value })
                      }
                    />
                  </div>

                  <div className="admin-form-group full">
                    <label className="admin-label">
                      Structured Page Sections Content (JSON)
                    </label>
                    <textarea
                      className="admin-textarea code"
                      style={{ minHeight: 320 }}
                      disabled={!canEditPages}
                      value={pageForm.contentText}
                      onChange={(e) =>
                        setPageForm({ ...pageForm, contentText: e.target.value })
                      }
                    />
                  </div>
                </div>

                {canEditPages && (
                  <div className="admin-actions-row" style={{ justifyContent: 'flex-end' }}>
                    <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                      <Save size={15} />
                      <span>{saving ? 'Saving...' : 'Save Page Changes'}</span>
                    </button>
                  </div>
                )}
              </form>
            ) : (
              <p style={{ color: 'rgba(255,252,201,0.6)' }}>
                No CMS pages found. Create a page or run database seeds.
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'site_info' && (
        <div className="admin-card">
          <form onSubmit={handleSaveSiteInfo}>
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label className="admin-label">Brand Name</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.brandName}
                  onChange={(e) => setSiteInfo({ ...siteInfo, brandName: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Copyright Notice</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.copyright}
                  onChange={(e) => setSiteInfo({ ...siteInfo, copyright: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Contact Emails (comma-separated)</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.emailsText}
                  onChange={(e) => setSiteInfo({ ...siteInfo, emailsText: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Phone Numbers (comma-separated)</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.phonesText}
                  onChange={(e) => setSiteInfo({ ...siteInfo, phonesText: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Instagram URL</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.instagram}
                  onChange={(e) => setSiteInfo({ ...siteInfo, instagram: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">LinkedIn URL</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.linkedIn}
                  onChange={(e) => setSiteInfo({ ...siteInfo, linkedIn: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Facebook URL</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.facebook}
                  onChange={(e) => setSiteInfo({ ...siteInfo, facebook: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">X (Twitter) URL</label>
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={siteInfo.x}
                  onChange={(e) => setSiteInfo({ ...siteInfo, x: e.target.value })}
                />
              </div>

              <div className="admin-form-group full">
                <div className="admin-actions-row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                  <label className="admin-label">Studio Offices</label>
                  {canEditSettings && (
                    <button
                      type="button"
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() =>
                        setSiteInfo({
                          ...siteInfo,
                          offices: [...siteInfo.offices, { label: '', address: '' }],
                        })
                      }
                    >
                      <Plus size={13} />
                      <span>Add Office</span>
                    </button>
                  )}
                </div>
                {siteInfo.offices.map((office, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 2fr auto',
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <input
                      className="admin-input"
                      disabled={!canEditSettings}
                      placeholder="Office label"
                      value={office.label}
                      onChange={(e) => {
                        const copy = [...siteInfo.offices];
                        copy[idx] = { ...copy[idx], label: e.target.value };
                        setSiteInfo({ ...siteInfo, offices: copy });
                      }}
                    />
                    <input
                      className="admin-input"
                      disabled={!canEditSettings}
                      placeholder="Address"
                      value={office.address}
                      onChange={(e) => {
                        const copy = [...siteInfo.offices];
                        copy[idx] = { ...copy[idx], address: e.target.value };
                        setSiteInfo({ ...siteInfo, offices: copy });
                      }}
                    />
                    {canEditSettings && (
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger admin-btn-sm"
                        onClick={() =>
                          setSiteInfo({
                            ...siteInfo,
                            offices: siteInfo.offices.filter((_, i) => i !== idx),
                          })
                        }
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {canEditSettings ? (
              <div className="admin-actions-row" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  <Save size={15} />
                  <span>{saving ? 'Saving...' : 'Save Global Settings'}</span>
                </button>
              </div>
            ) : (
              <p style={{ marginTop: 12, fontSize: 13, color: 'rgba(255, 242, 41, 0.85)' }}>
                Only super_admin or admin roles can update global site settings.
              </p>
            )}
          </form>
        </div>
      )}

      {activeTab === 'navigation' && (
        <div className="admin-card">
          <form onSubmit={handleSaveNavigation}>
            <div className="admin-actions-row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 16, color: '#fff' }}>Overlay &amp; Menu Links</h3>
              {canEditSettings && (
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary admin-btn-sm"
                  onClick={() =>
                    setNavLinks([
                      ...navLinks,
                      { label: '', to: '/', sortOrder: navLinks.length + 1, active: true },
                    ])
                  }
                >
                  <Plus size={14} />
                  <span>Add Link</span>
                </button>
              )}
            </div>

            {navLinks.map((link, idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 2fr 90px auto auto',
                  gap: 10,
                  alignItems: 'center',
                  marginBottom: 10,
                }}
              >
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  placeholder="Label"
                  value={link.label}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setNavLinks(next);
                  }}
                />
                <input
                  className="admin-input"
                  disabled={!canEditSettings}
                  placeholder="/route"
                  value={link.to}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...next[idx], to: e.target.value };
                    setNavLinks(next);
                  }}
                />
                <input
                  type="number"
                  className="admin-input"
                  disabled={!canEditSettings}
                  value={link.sortOrder}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...next[idx], sortOrder: e.target.value };
                    setNavLinks(next);
                  }}
                />
                <label className="admin-checkbox-row">
                  <input
                    type="checkbox"
                    disabled={!canEditSettings}
                    checked={Boolean(link.active)}
                    onChange={(e) => {
                      const next = [...navLinks];
                      next[idx] = { ...next[idx], active: e.target.checked };
                      setNavLinks(next);
                    }}
                  />
                  <span>Active</span>
                </label>
                {canEditSettings && (
                  <button
                    type="button"
                    className="admin-btn admin-btn-danger admin-btn-sm"
                    onClick={() => setNavLinks(navLinks.filter((_, i) => i !== idx))}
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            ))}

            {canEditSettings && (
              <div className="admin-actions-row" style={{ justifyContent: 'flex-end', marginTop: 14 }}>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  <Save size={15} />
                  <span>{saving ? 'Saving...' : 'Save Navigation Menu'}</span>
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {newPageModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal" style={{ maxWidth: 480 }}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Create Custom CMS Page</h2>
              <button
                type="button"
                onClick={() => setNewPageModal(false)}
                className="admin-btn admin-btn-secondary admin-btn-sm"
              >
                <X size={15} />
              </button>
            </div>
            <form onSubmit={handleCreateCustomPage}>
              <div className="admin-form-group">
                <label className="admin-label">Page Key *</label>
                <input
                  className="admin-input"
                  required
                  placeholder="e.g., press_kit"
                  value={newPageKey}
                  onChange={(e) => {
                    const moderated = moderatePageKeyInput(e.target.value);
                    setNewPageKey(moderated);
                    if (newPageKeyError) {
                      const check = validatePageKey(moderated);
                      setNewPageKeyError(check.valid ? '' : check.error);
                    }
                  }}
                  style={newPageKeyError ? { borderColor: '#ff8b91' } : undefined}
                />
                {newPageKeyError && (
                  <span style={{ fontSize: 12, color: '#ff8b91' }}>{newPageKeyError}</span>
                )}
              </div>
              <div className="admin-form-group">
                <label className="admin-label">Page Title *</label>
                <input
                  className="admin-input"
                  required
                  placeholder="Press Kit"
                  value={newPageTitle}
                  onChange={(e) => setNewPageTitle(e.target.value)}
                />
              </div>
              <div className="admin-form-group">
                <label className="admin-label">Route Slug *</label>
                <input
                  className="admin-input"
                  required
                  placeholder="/press-kit"
                  value={newPageSlug}
                  onChange={(e) => {
                    const moderated = moderateRouteSlugInput(e.target.value);
                    setNewPageSlug(moderated);
                    if (newPageSlugError) {
                      const check = validateRouteSlug(moderated);
                      setNewPageSlugError(check.valid ? '' : check.error);
                    }
                  }}
                  onBlur={() => {
                    const finalized = finalizeRouteSlug(newPageSlug);
                    setNewPageSlug(finalized);
                    const check = validateRouteSlug(finalized);
                    setNewPageSlugError(check.valid ? '' : check.error);
                  }}
                  style={newPageSlugError ? { borderColor: '#ff8b91' } : undefined}
                />
                {newPageSlugError && (
                  <span style={{ fontSize: 12, color: '#ff8b91' }}>{newPageSlugError}</span>
                )}
              </div>
              <div className="admin-actions-row" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setNewPageModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  Create Page
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDeleteModal
        isOpen={Boolean(deletePageTarget)}
        title="Delete CMS Page"
        itemName={deletePageTarget}
        description="This custom CMS page and its stored content sections will be permanently removed."
        confirmLabel="Delete Page"
        loading={saving}
        onConfirm={handleConfirmDeletePage}
        onCancel={() => setDeletePageTarget(null)}
      />
    </div>
  );
}
