import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Image as ImageIcon, Plus, Save, Trash2, Upload, Video } from 'lucide-react';
import { toast } from 'sonner';
import AdminSaveButton from '../../components/admin/AdminSaveButton';
import { validateImageFile, validateVideoFile } from '../../utils/mediaValidation';
import {
  finalizeRouteSlug,
  moderateRouteSlugInput,
  validateRouteSlug,
} from '../../utils/slugValidation';
import {
  clearCmsError,
  fetchCmsPages,
  fetchSiteSettings,
  saveCmsPage,
  saveSiteSetting,
} from '../../store/slices/cmsSlice';

function formatFileSize(bytes) {
  if (!bytes) return '0 B';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export default function AdminWebsiteCmsPage() {
  const dispatch = useDispatch();
  const { pages, settings, loading, saving, error } = useSelector(
    (state) => state.cms
  );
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
  const [routeSlugError, setRouteSlugError] = useState('');

  // Home page Cloudinary media & alt text state
  const [homeMedia, setHomeMedia] = useState({
    heroShowreelUrl: '',
    heroShowreelAlt: '',
    aboutImage: '',
    aboutImageAlt: '',
  });
  const [pendingBannerVideo, setPendingBannerVideo] = useState(null);
  const [pendingBannerPreview, setPendingBannerPreview] = useState('');
  const [pendingAboutImage, setPendingAboutImage] = useState(null);
  const [pendingAboutPreview, setPendingAboutPreview] = useState('');

  // Contact Us page structured CMS data & Cloudinary image state
  const [contactMedia, setContactMedia] = useState({
    headline: '',
    ctaLabel: '',
    ctaUrl: '',
    contactPrompt: '',
    officesPrompt: '',
    image: '',
    imageAlt: '',
  });
  const [pendingContactImage, setPendingContactImage] = useState(null);
  const [pendingContactPreview, setPendingContactPreview] = useState('');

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

  useEffect(() => {
    dispatch(fetchCmsPages());
    dispatch(fetchSiteSettings());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const visiblePages = useMemo(
    () => pages.filter((p) => p.pageKey !== 'manifesto'),
    [pages]
  );

  const currentPage = useMemo(
    () => visiblePages.find((p) => p.pageKey === selectedPageKey) || visiblePages[0] || null,
    [visiblePages, selectedPageKey]
  );

  useEffect(() => {
    return () => {
      if (pendingBannerPreview) URL.revokeObjectURL(pendingBannerPreview);
    };
  }, [pendingBannerPreview]);

  useEffect(() => {
    return () => {
      if (pendingAboutPreview) URL.revokeObjectURL(pendingAboutPreview);
    };
  }, [pendingAboutPreview]);

  useEffect(() => {
    return () => {
      if (pendingContactPreview) URL.revokeObjectURL(pendingContactPreview);
    };
  }, [pendingContactPreview]);

  const clearPendingHomeMedia = () => {
    if (pendingBannerPreview) URL.revokeObjectURL(pendingBannerPreview);
    if (pendingAboutPreview) URL.revokeObjectURL(pendingAboutPreview);
    if (pendingContactPreview) URL.revokeObjectURL(pendingContactPreview);
    setPendingBannerVideo(null);
    setPendingBannerPreview('');
    setPendingAboutImage(null);
    setPendingAboutPreview('');
    setPendingContactImage(null);
    setPendingContactPreview('');
  };

  const syncHomeMediaIntoJson = (patch) => {
    setHomeMedia((prev) => {
      const next = { ...prev, ...patch };
      setPageForm((formPrev) => {
        try {
          const parsed = JSON.parse(formPrev.contentText || '{}');
          return {
            ...formPrev,
            contentText: JSON.stringify(
              {
                ...parsed,
                heroShowreelUrl: next.heroShowreelUrl,
                heroShowreelAlt: next.heroShowreelAlt,
                aboutImage: next.aboutImage,
                aboutImageAlt: next.aboutImageAlt,
              },
              null,
              2
            ),
          };
        } catch {
          return formPrev;
        }
      });
      return next;
    });
  };

  const handleSelectBannerVideo = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateVideoFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (pendingBannerPreview) URL.revokeObjectURL(pendingBannerPreview);
    setPendingBannerVideo(file);
    setPendingBannerPreview(URL.createObjectURL(file));
  };

  const handleSelectAboutImage = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (pendingAboutPreview) URL.revokeObjectURL(pendingAboutPreview);
    setPendingAboutImage(file);
    setPendingAboutPreview(URL.createObjectURL(file));
  };

  const syncContactIntoJson = (patch) => {
    setContactMedia((prev) => {
      const next = { ...prev, ...patch };
      setPageForm((formPrev) => {
        try {
          const parsed = JSON.parse(formPrev.contentText || '{}');
          return {
            ...formPrev,
            contentText: JSON.stringify(
              {
                ...parsed,
                headline: next.headline,
                ctaLabel: next.ctaLabel,
                ...(next.ctaUrl ? { ctaUrl: next.ctaUrl } : {}),
                contactPrompt: next.contactPrompt,
                officesPrompt: next.officesPrompt,
                image: next.image,
                imageAlt: next.imageAlt,
              },
              null,
              2
            ),
          };
        } catch {
          return formPrev;
        }
      });
      return next;
    });
  };

  const handleSelectContactImage = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (pendingContactPreview) URL.revokeObjectURL(pendingContactPreview);
    setPendingContactImage(file);
    setPendingContactPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    if (currentPage) {
      setSelectedPageKey(currentPage.pageKey);
      setRouteSlugError('');
      clearPendingHomeMedia();
      const c = currentPage.content || {};
      setHomeMedia({
        heroShowreelUrl: c.heroShowreelUrl || '',
        heroShowreelAlt: c.heroShowreelAlt || '',
        aboutImage: c.aboutImage || '',
        aboutImageAlt: c.aboutImageAlt || '',
      });
      setContactMedia({
        headline: c.headline || '',
        ctaLabel: c.ctaLabel || '',
        ctaUrl: c.ctaUrl || '',
        contactPrompt: c.contactPrompt || '',
        officesPrompt: c.officesPrompt || '',
        image: c.image || '',
        imageAlt: c.imageAlt || '',
      });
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

    if (selectedPageKey === 'home') {
      if (pendingBannerVideo && !homeMedia.heroShowreelAlt.trim()) {
        toast.warning('Please provide alt text for the uploaded Banner Video.');
        return;
      }
      if (pendingAboutImage && !homeMedia.aboutImageAlt.trim()) {
        toast.warning('Please provide alt text for the uploaded About Us section image.');
        return;
      }

      parsedContent.heroShowreelUrl = homeMedia.heroShowreelUrl;
      if (homeMedia.aboutImage) {
        parsedContent.aboutImage = homeMedia.aboutImage;
      }
      parsedContent.heroShowreelAlt = homeMedia.heroShowreelAlt.trim();
      parsedContent.aboutImageAlt = homeMedia.aboutImageAlt.trim();
    }

    if (selectedPageKey === 'contact') {
      if (pendingContactImage && !contactMedia.imageAlt.trim()) {
        toast.warning('Please provide alt text for the uploaded Contact Us image.');
        return;
      }

      parsedContent.headline = contactMedia.headline.trim();
      parsedContent.ctaLabel = contactMedia.ctaLabel.trim();
      if (contactMedia.ctaUrl.trim()) {
        parsedContent.ctaUrl = contactMedia.ctaUrl.trim();
      } else {
        delete parsedContent.ctaUrl;
      }
      parsedContent.contactPrompt = contactMedia.contactPrompt.trim();
      parsedContent.officesPrompt = contactMedia.officesPrompt.trim();
      if (contactMedia.image) {
        parsedContent.image = contactMedia.image;
      }
      parsedContent.imageAlt = contactMedia.imageAlt.trim();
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
          ...(selectedPageKey === 'home'
            ? {
                bannerVideo: pendingBannerVideo || undefined,
                aboutImage: pendingAboutImage || undefined,
                bannerVideoAlt: homeMedia.heroShowreelAlt.trim(),
                aboutImageAlt: homeMedia.aboutImageAlt.trim(),
              }
            : {}),
          ...(selectedPageKey === 'contact'
            ? {
                contactImage: pendingContactImage || undefined,
                contactImageAlt: contactMedia.imageAlt.trim(),
              }
            : {}),
        },
      })
    );

    if (!action.error) {
      clearPendingHomeMedia();
      toast.success(`Saved CMS page "${pageForm.title}".`);
    } else {
      toast.error(action.payload?.message || 'Failed to save CMS page.');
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

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Website CMS</h1>
          <p className="admin-page-subtitle">
            Manage all website pages, SEO metadata, structured page content, and global brand settings.
          </p>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab ${activeTab === 'pages' ? 'active' : ''}`}
          onClick={() => setActiveTab('pages')}
        >
          Pages &amp; Sections ({visiblePages.length})
        </button>
        <button
          type="button"
          className={`admin-tab ${activeTab === 'site_info' ? 'active' : ''}`}
          onClick={() => setActiveTab('site_info')}
        >
          Global Site Info &amp; Socials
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
              {loading && visiblePages.length === 0 ? (
                <div style={{ padding: 8, fontSize: 13 }}>Loading pages...</div>
              ) : (
                visiblePages.map((p) => (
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

                  {currentPage.pageKey === 'home' && (
                    <div className="admin-form-group full">
                      <div
                        style={{
                          padding: 16,
                          borderRadius: 12,
                          border: '1px solid rgba(255, 252, 201, 0.14)',
                          background: '#16161f',
                        }}
                      >
                        <div style={{ marginBottom: 14 }}>
                          <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>
                            Home Page Media & Alt Text (Cloudinary)
                          </div>
                          <div style={{ fontSize: 12, color: 'rgba(255,252,201,0.6)', marginTop: 2 }}>
                            Select a new Banner Video or About Us Image to preview locally; files upload to Cloudinary when you click Save Page Changes.
                          </div>
                        </div>

                        <div className="admin-form-grid">
                          {/* Banner Video Card */}
                          <div
                            style={{
                              padding: 14,
                              borderRadius: 10,
                              border: '1px solid rgba(255, 252, 201, 0.1)',
                              background: '#111118',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 12,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                              <span className="admin-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                                <Video size={14} />
                                <span>Banner Video (max 50 MB)</span>
                              </span>
                              {canEditPages && (
                                <label className="admin-btn admin-btn-secondary admin-btn-sm" style={{ cursor: 'pointer' }}>
                                  <Upload size={13} />
                                  <span>{pendingBannerVideo ? 'Change Video' : 'Upload Video'}</span>
                                  <input
                                    type="file"
                                    hidden
                                    accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
                                    onChange={handleSelectBannerVideo}
                                  />
                                </label>
                              )}
                            </div>

                            {pendingBannerVideo && (
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#fff229' }}>
                                <span>
                                  Selected: {pendingBannerVideo.name} ({formatFileSize(pendingBannerVideo.size)})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (pendingBannerPreview) URL.revokeObjectURL(pendingBannerPreview);
                                    setPendingBannerVideo(null);
                                    setPendingBannerPreview('');
                                  }}
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                >
                                  Clear
                                </button>
                              </div>
                            )}

                            {pendingBannerPreview || homeMedia.heroShowreelUrl ? (
                              <video
                                key={pendingBannerPreview || homeMedia.heroShowreelUrl}
                                src={pendingBannerPreview || homeMedia.heroShowreelUrl}
                                controls
                                muted
                                playsInline
                                style={{
                                  width: '100%',
                                  maxHeight: 200,
                                  borderRadius: 8,
                                  background: '#000',
                                  border: '1px solid rgba(255,252,201,0.12)',
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  padding: 20,
                                  textAlign: 'center',
                                  fontSize: 12.5,
                                  color: 'rgba(255,252,201,0.5)',
                                  borderRadius: 8,
                                  border: '1px dashed rgba(255,252,201,0.18)',
                                }}
                              >
                                No banner video uploaded yet.
                              </div>
                            )}

                            <div>
                              <label className="admin-label" style={{ display: 'block', marginBottom: 6 }}>
                                Banner Video Alt Text {pendingBannerVideo ? '*' : ''}
                              </label>
                              <input
                                className="admin-input"
                                disabled={!canEditPages}
                                maxLength={255}
                                placeholder="e.g., Grow More creative studio showreel video"
                                value={homeMedia.heroShowreelAlt}
                                onChange={(e) => syncHomeMediaIntoJson({ heroShowreelAlt: e.target.value })}
                              />
                            </div>
                          </div>

                          {/* About Us Image Card */}
                          <div
                            style={{
                              padding: 14,
                              borderRadius: 10,
                              border: '1px solid rgba(255, 252, 201, 0.1)',
                              background: '#111118',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 12,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                              <span className="admin-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                                <ImageIcon size={14} />
                                <span>About Us Image (max 5 MB)</span>
                              </span>
                              {canEditPages && (
                                <label className="admin-btn admin-btn-secondary admin-btn-sm" style={{ cursor: 'pointer' }}>
                                  <Upload size={13} />
                                  <span>{pendingAboutImage ? 'Change Image' : 'Upload Image'}</span>
                                  <input
                                    type="file"
                                    hidden
                                    accept="image/jpeg,image/png,image/webp,image/avif"
                                    onChange={handleSelectAboutImage}
                                  />
                                </label>
                              )}
                            </div>

                            {pendingAboutImage && (
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#fff229' }}>
                                <span>
                                  Selected: {pendingAboutImage.name} ({formatFileSize(pendingAboutImage.size)})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (pendingAboutPreview) URL.revokeObjectURL(pendingAboutPreview);
                                    setPendingAboutImage(null);
                                    setPendingAboutPreview('');
                                  }}
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                >
                                  Clear
                                </button>
                              </div>
                            )}

                            {pendingAboutPreview || homeMedia.aboutImage ? (
                              <img
                                src={pendingAboutPreview || homeMedia.aboutImage}
                                alt={homeMedia.aboutImageAlt || 'About Us section preview'}
                                style={{
                                  width: '100%',
                                  maxHeight: 200,
                                  objectFit: 'contain',
                                  borderRadius: 8,
                                  background: '#09090d',
                                  border: '1px solid rgba(255,252,201,0.12)',
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  padding: 20,
                                  textAlign: 'center',
                                  fontSize: 12.5,
                                  color: 'rgba(255,252,201,0.5)',
                                  borderRadius: 8,
                                  border: '1px dashed rgba(255,252,201,0.18)',
                                }}
                              >
                                Using default studio illustration. Upload an image to override it on Cloudinary.
                              </div>
                            )}

                            <div>
                              <label className="admin-label" style={{ display: 'block', marginBottom: 6 }}>
                                About Us Image Alt Text {pendingAboutImage ? '*' : ''}
                              </label>
                              <input
                                className="admin-input"
                                disabled={!canEditPages}
                                maxLength={255}
                                placeholder="e.g., Grow More creative production studio team"
                                value={homeMedia.aboutImageAlt}
                                onChange={(e) => syncHomeMediaIntoJson({ aboutImageAlt: e.target.value })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentPage.pageKey === 'contact' && (
                    <div className="admin-form-group full">
                      <div
                        style={{
                          padding: 16,
                          borderRadius: 12,
                          border: '1px solid rgba(255, 252, 201, 0.14)',
                          background: '#16161f',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            flexWrap: 'wrap',
                            marginBottom: 14,
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>
                              Contact Us Page Content &amp; Image (Cloudinary)
                            </div>
                            <div style={{ fontSize: 12, color: 'rgba(255,252,201,0.6)', marginTop: 2 }}>
                              Manage Contact page copy and upload the studio image to Cloudinary (converted to compressed WebP on Save).
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveTab('site_info')}
                            className="admin-btn admin-btn-secondary admin-btn-sm"
                          >
                            Edit Emails, Phones &amp; Offices
                          </button>
                        </div>

                        <div className="admin-form-grid">
                          <div className="admin-form-group full">
                            <label className="admin-label">Headline</label>
                            <textarea
                              className="admin-textarea"
                              style={{ minHeight: 74 }}
                              disabled={!canEditPages}
                              placeholder="Have an idea ready to grow? Let’s turn it into something unforgettable."
                              value={contactMedia.headline}
                              onChange={(e) => syncContactIntoJson({ headline: e.target.value })}
                            />
                          </div>

                          <div className="admin-form-group">
                            <label className="admin-label">CTA Button Label</label>
                            <input
                              className="admin-input"
                              disabled={!canEditPages}
                              placeholder="Get in touch"
                              value={contactMedia.ctaLabel}
                              onChange={(e) => syncContactIntoJson({ ctaLabel: e.target.value })}
                            />
                          </div>

                          <div className="admin-form-group">
                            <label className="admin-label">CTA Link URL (optional)</label>
                            <input
                              className="admin-input"
                              disabled={!canEditPages}
                              placeholder="Leave blank to use Typeform or primary email"
                              value={contactMedia.ctaUrl}
                              onChange={(e) => syncContactIntoJson({ ctaUrl: e.target.value })}
                            />
                          </div>

                          <div className="admin-form-group">
                            <label className="admin-label">Contact Section Prompt</label>
                            <input
                              className="admin-input"
                              disabled={!canEditPages}
                              placeholder="Got a project in mind? Reach out to us at:"
                              value={contactMedia.contactPrompt}
                              onChange={(e) => syncContactIntoJson({ contactPrompt: e.target.value })}
                            />
                          </div>

                          <div className="admin-form-group">
                            <label className="admin-label">Offices Section Prompt</label>
                            <input
                              className="admin-input"
                              disabled={!canEditPages}
                              placeholder="Want to visit our studio? Find us at:"
                              value={contactMedia.officesPrompt}
                              onChange={(e) => syncContactIntoJson({ officesPrompt: e.target.value })}
                            />
                          </div>

                          <div className="admin-form-group full">
                            <div
                              style={{
                                padding: 14,
                                borderRadius: 10,
                                border: '1px solid rgba(255, 252, 201, 0.1)',
                                background: '#111118',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 12,
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: 8,
                                }}
                              >
                                <span
                                  className="admin-label"
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                                >
                                  <ImageIcon size={14} />
                                  <span>Contact Section Image (max 5 MB, WebP compressed)</span>
                                </span>
                                {canEditPages && (
                                  <label
                                    className="admin-btn admin-btn-secondary admin-btn-sm"
                                    style={{ cursor: 'pointer' }}
                                  >
                                    <Upload size={13} />
                                    <span>
                                      {pendingContactImage ? 'Change Image' : 'Upload Image'}
                                    </span>
                                    <input
                                      type="file"
                                      hidden
                                      accept="image/jpeg,image/png,image/webp,image/avif"
                                      onChange={handleSelectContactImage}
                                    />
                                  </label>
                                )}
                              </div>

                              {pendingContactImage && (
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    fontSize: 12,
                                    color: '#fff229',
                                  }}
                                >
                                  <span>
                                    Selected: {pendingContactImage.name} (
                                    {formatFileSize(pendingContactImage.size)})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (pendingContactPreview) {
                                        URL.revokeObjectURL(pendingContactPreview);
                                      }
                                      setPendingContactImage(null);
                                      setPendingContactPreview('');
                                    }}
                                    className="admin-btn admin-btn-secondary admin-btn-sm"
                                  >
                                    Clear
                                  </button>
                                </div>
                              )}

                              {pendingContactPreview || contactMedia.image ? (
                                <img
                                  src={pendingContactPreview || contactMedia.image}
                                  alt={contactMedia.imageAlt || 'Contact Us preview'}
                                  style={{
                                    width: '100%',
                                    maxHeight: 220,
                                    objectFit: 'contain',
                                    borderRadius: 8,
                                    background: '#09090d',
                                    border: '1px solid rgba(255,252,201,0.12)',
                                  }}
                                />
                              ) : (
                                <div
                                  style={{
                                    padding: 20,
                                    textAlign: 'center',
                                    fontSize: 12.5,
                                    color: 'rgba(255,252,201,0.5)',
                                    borderRadius: 8,
                                    border: '1px dashed rgba(255,252,201,0.18)',
                                  }}
                                >
                                  No Contact Us image selected yet. Upload an image to store on Cloudinary.
                                </div>
                              )}

                              <div>
                                <label
                                  className="admin-label"
                                  style={{ display: 'block', marginBottom: 6 }}
                                >
                                  Contact Image Alt Text {pendingContactImage ? '*' : ''}
                                </label>
                                <input
                                  className="admin-input"
                                  disabled={!canEditPages}
                                  maxLength={255}
                                  placeholder="e.g., Grow More Jeddah creative studio space"
                                  value={contactMedia.imageAlt}
                                  onChange={(e) =>
                                    syncContactIntoJson({ imageAlt: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="admin-form-group full">
                    <label className="admin-label">
                      Structured Page Sections Content (JSON)
                    </label>
                    <textarea
                      className="admin-textarea code"
                      style={{ minHeight: 320 }}
                      disabled={!canEditPages}
                      value={pageForm.contentText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPageForm({ ...pageForm, contentText: val });
                        if (selectedPageKey === 'home') {
                          try {
                            const parsed = JSON.parse(val);
                            setHomeMedia({
                              heroShowreelUrl: parsed.heroShowreelUrl || '',
                              heroShowreelAlt: parsed.heroShowreelAlt || '',
                              aboutImage: parsed.aboutImage || '',
                              aboutImageAlt: parsed.aboutImageAlt || '',
                            });
                          } catch {
                            // Wait for valid JSON syntax
                          }
                        } else if (selectedPageKey === 'contact') {
                          try {
                            const parsed = JSON.parse(val);
                            setContactMedia({
                              headline: parsed.headline || '',
                              ctaLabel: parsed.ctaLabel || '',
                              ctaUrl: parsed.ctaUrl || '',
                              contactPrompt: parsed.contactPrompt || '',
                              officesPrompt: parsed.officesPrompt || '',
                              image: parsed.image || '',
                              imageAlt: parsed.imageAlt || '',
                            });
                          } catch {
                            // Wait for valid JSON syntax
                          }
                        }
                      }}
                    />
                  </div>
                </div>

                {canEditPages && (
                  <div className="admin-actions-row" style={{ justifyContent: 'flex-end' }}>
                    <AdminSaveButton
                      saving={saving}
                      hasMedia={
                        (selectedPageKey === 'home' &&
                          Boolean(pendingBannerVideo || pendingAboutImage)) ||
                        (selectedPageKey === 'contact' && Boolean(pendingContactImage))
                      }
                      icon={<Save size={15} />}
                      idleLabel="Save Page Changes"
                      savingLabel="Saving..."
                      uploadLabel="Uploading..."
                      processingLabel="Processing & Saving..."
                    />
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
                <AdminSaveButton
                  saving={saving}
                  icon={<Save size={15} />}
                  idleLabel="Save Global Settings"
                  savingLabel="Saving..."
                />
              </div>
            ) : (
              <p style={{ marginTop: 12, fontSize: 13, color: 'rgba(255, 242, 41, 0.85)' }}>
                Only super_admin or admin roles can update global site settings.
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
