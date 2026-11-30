import { useRef, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TEAM_ASSIGNMENTS } from '../../data/teamAssignmentData';
import { useSectionReveal } from '../../lib/useEditorialMotion';
import { ContourBackdrop } from '../shared/ContourBackdrop';
import { SplitHoverText } from '../shared/KineticButton';
import { useRouteCurtain } from '../shared/RouteCurtain';

gsap.registerPlugin(ScrollTrigger);

export interface FooterSectionProps {
  reducedMotion: boolean;
}

function ZeitHoverArrow() {
  return (
    <span className="zeit-hover-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" className="zeit-hover-arrow__svg">
        <path
          d="M3.5 12H19.5M13.5 6L19.5 12L13.5 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function FooterSection({ reducedMotion }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const topVisorSvgRef = useRef<SVGSVGElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { navigateWithCurtain, navigateWithDarkZoom } = useRouteCurtain();

  const isOnAssignmentRoute = location.pathname.startsWith('/phan-cong');
  const isOnSubpageDetail =
    isOnAssignmentRoute ||
    (location.pathname.startsWith('/thuc-nghiem/') &&
      location.pathname !== '/thuc-nghiem/');

  useSectionReveal(footerRef, reducedMotion);

  useGSAP(
    () => {
      const footer = footerRef.current;
      const visorSvg = topVisorSvgRef.current;
      if (!footer || !visorSvg) return;

      if (reducedMotion) {
        visorSvg.style.transform = 'scaleY(0.82)';
        return;
      }

      gsap.fromTo(
        visorSvg,
        { scaleY: 1.12 },
        {
          scaleY: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top 98%',
            end: 'top 38%',
            scrub: true,
          },
        }
      );
    },
    { scope: footerRef, dependencies: [reducedMotion, location.pathname] }
  );

  const handleOpenSubpage = (
    toPath: string,
    origin?: HTMLElement | MouseEvent<HTMLElement> | null
  ) => {
    if (
      origin &&
      'metaKey' in origin &&
      (origin.metaKey || origin.ctrlKey || origin.shiftKey || origin.button !== 0)
    ) {
      return;
    }

    if (location.pathname === toPath) {
      if (origin && 'preventDefault' in origin) {
        origin.preventDefault();
      }
      window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      window.dispatchEvent(
        new CustomEvent('app:lenis-scroll', {
          detail: { top: 0, immediate: reducedMotion },
        })
      );
      return;
    }

    if (isOnSubpageDetail) {
      if (origin && 'preventDefault' in origin) {
        origin.preventDefault();
      }
      navigate(toPath);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      window.dispatchEvent(
        new CustomEvent('app:lenis-scroll', { detail: { top: 0, immediate: true } })
      );
      return;
    }

    navigateWithDarkZoom(toPath, origin ?? null, {
      returnPath: location.pathname,
    });
  };

  return (
    <footer
      id="tong-ket"
      ref={footerRef}
      className={`lando-footer-frame ${isOnAssignmentRoute ? 'lando-footer-frame--compact' : ''}`.trim()}
      data-surface="dark"
      aria-labelledby="footer-heading"
    >
      {/* Crisp Lando Sculpted Top Visor Arch (Zero Muddy Blur!) */}
      <div className="lando-footer-top-visor" aria-hidden="true">
        <svg
          ref={topVisorSvgRef}
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="lando-footer-top-visor__svg"
        >
          <path
            d="M0,-4 H1440 V78 C1080,10 360,10 0,78 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="lando-footer-chamber">
        {/* Authentic Lando Raised Center Tab protruding upward into the bright neon-lime blend sky */}
        <div className="lando-footer-raised-tab" aria-hidden="true">
          <svg
            viewBox="0 0 72 36"
            preserveAspectRatio="none"
            className="lando-footer-raised-tab__ramp"
          >
            <path d="M0,35 C28,35 42,0 72,0 V36 H0 Z" fill="#26291f" />
          </svg>
          <div className="lando-footer-raised-tab__plateau" />
          <svg
            viewBox="0 0 72 36"
            preserveAspectRatio="none"
            className="lando-footer-raised-tab__ramp"
          >
            <path d="M0,0 C30,0 44,35 72,35 V36 H0 Z" fill="#26291f" />
          </svg>
        </div>

        <div className="lando-footer-chamber__backdrop" aria-hidden="true">
          <ContourBackdrop variant="dark" />
        </div>

        {/* Subtle Top-Left Lando Corner Watermark */}
        <div className="lando-footer-watermark" aria-hidden="true">
          <span>FIREFLY</span>
          <span>ALGORITHM</span>
        </div>

        {/* 1. Centered Single-Line Headline */}
        <div className="lando-footer-hero">
          <h2 id="footer-heading" tabIndex={-1} className="lando-footer-headline">
            <span className="reveal-mask">
              <span className="reveal-line">
                {isOnAssignmentRoute ? (
                  <>
                    <span className="lando-footer-headline__sans">THUẬT TOÁN</span>{' '}
                    <span className="lando-footer-headline__serif">ĐOM ĐÓM</span>
                  </>
                ) : (
                  <>
                    <span className="lando-footer-headline__sans">PHÂN CÔNG</span>{' '}
                    <span className="lando-footer-headline__serif">NHIỆM VỤ</span>
                  </>
                )}
              </span>
            </span>
          </h2>
        </div>

        {/* 2. Single-Viewport Centered Swiss Hairline Roster (11 Members) + CTA */}
        <div className="lando-footer-lower-grid reveal-fade">
          <div className="lando-footer-center-dock">
            {!isOnAssignmentRoute ? (
              <div className="lando-roster-ledger">
                <div className="lando-roster-grid" role="list" aria-label="Danh sách 11 thành viên">
                  {TEAM_ASSIGNMENTS.map((m) => (
                    <Link
                      key={m.slug}
                      to={`/phan-cong/${m.slug}`}
                      role="listitem"
                      className="lando-roster-item"
                      onClick={(ev) => handleOpenSubpage(`/phan-cong/${m.slug}`, ev)}
                    >
                      <span className="lando-roster-item__lead">
                        <ZeitHoverArrow />
                        <span className="lando-roster-item__who">
                          <span className="lando-roster-item__num">
                            {String(m.memberNumber).padStart(2, '0')}
                          </span>
                          <span className="lando-roster-item__name">{m.memberName}</span>
                        </span>
                      </span>
                      <span className="lando-roster-item__role">{m.shortRole}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="lando-footer-cta-row">
              {isOnAssignmentRoute ? (
                <Link
                  to="/"
                  aria-label="QUAY VỀ TRANG CHỦ"
                  className="lando-footer-cta-btn"
                  onClick={(e) => navigateWithCurtain('/', e)}
                >
                  <SplitHoverText text="QUAY VỀ TRANG CHỦ" />
                  <span className="lando-footer-cta-btn__icon" aria-hidden="true">
                    <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--primary">
                      ↗
                    </span>
                    <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--clone">
                      ↗
                    </span>
                  </span>
                </Link>
              ) : (
                <Link
                  to="/phan-cong"
                  aria-label="XEM CHI TIẾT PHÂN CÔNG"
                  className="lando-footer-cta-btn"
                  onClick={(e) => handleOpenSubpage('/phan-cong', e)}
                >
                  <SplitHoverText text="XEM CHI TIẾT PHÂN CÔNG" />
                  <span className="lando-footer-cta-btn__icon" aria-hidden="true">
                    <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--primary">
                      ↗
                    </span>
                    <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--clone">
                      ↗
                    </span>
                  </span>
                </Link>
              )}

              <a
                href="https://github.com/gmaanx/firefly-project"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mở mã nguồn dự án trên GitHub (tab mới)"
                className="lando-footer-cta-btn lando-footer-cta-btn--github"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="lando-footer-cta-btn__mark"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z" />
                </svg>
                <SplitHoverText text="GITHUB DỰ ÁN" />
                <span className="lando-footer-cta-btn__icon" aria-hidden="true">
                  <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--primary">
                    ↗
                  </span>
                  <span className="lando-footer-cta-btn__arrow lando-footer-cta-btn__arrow--clone">
                    ↗
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 3. Lando Bottom-Left Raised Neon-Lime Copyright Ear */}
        <div className="lando-footer-ears">
          <div className="lando-footer-ear lando-footer-ear--left">
            <span className="lando-footer-ear__copy">
              <strong>© 2026 Nhóm Seminar FA.</strong> Chương 13 · Xin-She Yang (2008)
            </span>
            <svg
              viewBox="0 0 42 36"
              preserveAspectRatio="none"
              className="lando-footer-ear__ramp lando-footer-ear__ramp--right"
              aria-hidden="true"
            >
              <path d="M0,0 C10,0 15,4 22,14 L34,30 C37,34 40,36 42,36 H0 Z" fill="#d2ff00" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
