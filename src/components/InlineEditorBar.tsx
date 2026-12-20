import { useState, type ChangeEvent } from 'react';
import type { HeroCopy, PortfolioData, ProjectItem } from '../types/portfolio';
import { readImageFileAsDataUrl } from '../utils/editorStorage';

interface InlineEditorBarProps {
  portfolio: PortfolioData;
  defaultHeroCopy: HeroCopy;
  hasUnsavedDraft: boolean;
  onUpdate: (updater: (prev: PortfolioData) => PortfolioData) => void;
  onExportJson: () => void;
  onExportHtml: () => void;
  onReset: () => void;
  onCloseEditor: () => void;
  onJumpSection: (id?: string) => void;
  onOpenProject: (slug: string) => void;
}

type EditorTab = 'hero' | 'works' | 'about';

export function InlineEditorBar({
  portfolio,
  defaultHeroCopy,
  hasUnsavedDraft,
  onUpdate,
  onExportJson,
  onExportHtml,
  onReset,
  onCloseEditor,
  onJumpSection,
  onOpenProject,
}: InlineEditorBarProps) {
  const [tab, setTab] = useState<EditorTab>('works');
  const [expanded, setExpanded] = useState<boolean>(true);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    portfolio.projects[0]?.slug || ''
  );

  const selectedProject: ProjectItem | undefined =
    portfolio.projects.find((p) => p.slug === selectedSlug) || portfolio.projects[0];

  const heroCopy: HeroCopy = portfolio.heroCopy ?? defaultHeroCopy;
  const spotlight = heroCopy.featuredSpotlight ?? {
    kicker: '',
    title: '0416 memorial',
    meta: '',
    description: '',
    primaryCta: '작품 자세히 보기 ↗',
    secondaryCta: 'All Works ↓',
  };

  const patchHeroCopy = (patch: Partial<HeroCopy>) => {
    onUpdate((prev) => ({
      ...prev,
      heroCopy: {
        ...(prev.heroCopy ?? defaultHeroCopy),
        ...patch,
      },
    }));
  };

  const handleUploadSpotlightImg = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readImageFileAsDataUrl(file, 1600);
    patchHeroCopy({
      featuredSpotlight: {
        ...spotlight,
        imageUrl: dataUrl,
      },
    });
    e.target.value = '';
  };

  const handleUploadWorkThumb = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedProject) return;
    const dataUrl = await readImageFileAsDataUrl(file, 1400);
    onUpdate((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.slug === selectedProject.slug
          ? {
              ...p,
              isPlaceholderSlot: false,
              slotState: 'published',
              coverMedia: { ...p.coverMedia, thumbnailUrl: dataUrl },
            }
          : p
      ),
    }));
    e.target.value = '';
  };

  const handleAddGalleryPlate = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedProject) return;
    const dataUrl = await readImageFileAsDataUrl(file, 1600);
    const nextIdx = selectedProject.gallery.length + 1;
    onUpdate((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.slug === selectedProject.slug
          ? {
              ...p,
              gallery: [
                ...p.gallery,
                {
                  id: `plate-custom-${Date.now()}`,
                  mediaType: 'image',
                  stage: 'stage1',
                  title: file.name.replace(/\.[^.]+$/, '') || `추가 도판 ${nextIdx}`,
                  caption: '브라우저 편집 모드에서 삽입됨',
                  url: dataUrl,
                  aspectRatio: '4:3',
                },
              ],
            }
          : p
      ),
    }));
    e.target.value = '';
  };

  return (
    <aside className="jjs-editor-dock no-print" aria-label="공동작업 페이지별 편집기">
      <div className="jjs-editor-topbar">
        <div className="jjs-editor-tabs">
          <span className="jjs-editor-badge">EDIT MODE</span>
          <button
            type="button"
            className={`jjs-etab ${tab === 'hero' ? 'is-active' : ''}`}
            onClick={() => {
              setTab('hero');
              setExpanded(true);
              onJumpSection();
            }}
          >
            01 Hero &amp; Spotlight
          </button>
          <button
            type="button"
            className={`jjs-etab ${tab === 'works' ? 'is-active' : ''}`}
            onClick={() => {
              setTab('works');
              setExpanded(true);
              onJumpSection('works');
            }}
          >
            02 작품별 텍스트·이미지
          </button>
          <button
            type="button"
            className={`jjs-etab ${tab === 'about' ? 'is-active' : ''}`}
            onClick={() => {
              setTab('about');
              setExpanded(true);
              onJumpSection('contact');
            }}
          >
            03 About·문구
          </button>
        </div>

        <div className="jjs-editor-actions">
          <button type="button" className="jjs-ebtn" onClick={() => setExpanded((v) => !v)}>
            {expanded ? '접기 ▾' : '열기 ▴'}
          </button>
          <button type="button" className="jjs-ebtn is-primary" onClick={onExportJson}>
            JSON 내보내기
          </button>
          <button type="button" className="jjs-ebtn is-primary" onClick={onExportHtml}>
            HTML 저장
          </button>
          {hasUnsavedDraft && (
            <button type="button" className="jjs-ebtn is-danger" onClick={onReset}>
              초기화
            </button>
          )}
          <button type="button" className="jjs-ebtn" onClick={onCloseEditor}>
            닫기 ✕
          </button>
        </div>
      </div>

      {expanded && (
        <div className="jjs-editor-body">
          {tab === 'hero' && (
            <div className="jjs-editor-grid">
              <label className="jjs-field">
                <span>Hero 상단 크레딧 (스탬프)</span>
                <input
                  value={heroCopy.creditLabel}
                  onChange={(e) => patchHeroCopy({ creditLabel: e.target.value })}
                />
              </label>
              <label className="jjs-field">
                <span>Featured Space 제목</span>
                <input
                  value={spotlight.title}
                  onChange={(e) =>
                    patchHeroCopy({ featuredSpotlight: { ...spotlight, title: e.target.value } })
                  }
                />
              </label>
              <label className="jjs-field">
                <span>Featured 메타</span>
                <input
                  value={spotlight.meta}
                  onChange={(e) =>
                    patchHeroCopy({ featuredSpotlight: { ...spotlight, meta: e.target.value } })
                  }
                />
              </label>
              <label className="jjs-field is-wide">
                <span>Featured 설명</span>
                <textarea
                  rows={2}
                  value={spotlight.description}
                  onChange={(e) =>
                    patchHeroCopy({
                      featuredSpotlight: { ...spotlight, description: e.target.value },
                    })
                  }
                />
              </label>
              <div className="jjs-field">
                <span>Featured 대표 사진 교체</span>
                <label className="jjs-upload-btn">
                  이미지 선택 (JPG/PNG) ↗
                  <input type="file" accept="image/*" hidden onChange={handleUploadSpotlightImg} />
                </label>
              </div>
            </div>
          )}

          {tab === 'works' && selectedProject && (
            <div className="jjs-editor-grid">
              <label className="jjs-field">
                <span>편집할 페이지 / 작품 선택</span>
                <select
                  value={selectedProject.slug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                >
                  {portfolio.projects.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.indexNumber} {p.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="jjs-field">
                <span>제목</span>
                <input
                  value={selectedProject.title}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      projects: prev.projects.map((p) =>
                        p.slug === selectedProject.slug ? { ...p, title: e.target.value } : p
                      ),
                    }))
                  }
                />
              </label>
              <label className="jjs-field">
                <span>부제 / 키워드</span>
                <input
                  value={selectedProject.subtitle || ''}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      projects: prev.projects.map((p) =>
                        p.slug === selectedProject.slug ? { ...p, subtitle: e.target.value } : p
                      ),
                    }))
                  }
                />
              </label>
              <label className="jjs-field is-wide">
                <span>한 줄 요약 (One-Liner)</span>
                <textarea
                  rows={2}
                  value={selectedProject.oneLiner}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      projects: prev.projects.map((p) =>
                        p.slug === selectedProject.slug ? { ...p, oneLiner: e.target.value } : p
                      ),
                    }))
                  }
                />
              </label>
              <div className="jjs-field">
                <span>썸네일 대표 이미지 교체</span>
                <label className="jjs-upload-btn">
                  썸네일 업로드 ↗
                  <input type="file" accept="image/*" hidden onChange={handleUploadWorkThumb} />
                </label>
              </div>
              <div className="jjs-field">
                <span>상세 도판 갤러리 추가 ({selectedProject.gallery.length}장)</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <label className="jjs-upload-btn">
                    + 이미지 삽입
                    <input type="file" accept="image/*" hidden onChange={handleAddGalleryPlate} />
                  </label>
                  <button
                    type="button"
                    className="jjs-ebtn"
                    onClick={() => onOpenProject(selectedProject.slug)}
                  >
                    상세페이지 열기 ↗
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="jjs-editor-grid">
              <label className="jjs-field is-wide">
                <span>엔딩 / 디자이너 대표 문구</span>
                <input
                  value={portfolio.owner.tagline}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      owner: { ...prev.owner, tagline: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="jjs-field is-wide">
                <span>짧은 소개 (About Short)</span>
                <textarea
                  rows={2}
                  value={portfolio.owner.aboutShort}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      owner: { ...prev.owner, aboutShort: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="jjs-field">
                <span>이메일</span>
                <input
                  value={portfolio.owner.contactAndLinks.email || ''}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      owner: {
                        ...prev.owner,
                        contactAndLinks: {
                          ...prev.owner.contactAndLinks,
                          email: e.target.value,
                        },
                      },
                    }))
                  }
                />
              </label>
              <label className="jjs-field">
                <span>인스타그램 URL</span>
                <input
                  value={portfolio.owner.contactAndLinks.instagram || ''}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      owner: {
                        ...prev.owner,
                        contactAndLinks: {
                          ...prev.owner.contactAndLinks,
                          instagram: e.target.value,
                        },
                      },
                    }))
                  }
                />
              </label>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
