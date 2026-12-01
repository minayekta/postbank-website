"use client";

import {
  Accessibility,
  CaseUpper,
  Contrast,
  Eye,
  ImagePlus,
  MousePointer2,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import "./accessibility.css";

type Settings = {
  font: number;
  zoom: number;
  contrast: boolean;
  grayscale: boolean;
  cursor: boolean;
  images: boolean;
};

const defaults: Settings = {
  font: 100,
  zoom: 100,
  contrast: false,
  grayscale: false,
  cursor: false,
  images: false,
};

const STORAGE_KEY = "postbank-accessibility";

function clamp(value: number) {
  return Math.max(80, Math.min(150, value));
}

type AccessibilityModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AccessibilityModal({
  open,
  onClose,
}: AccessibilityModalProps) {
  const [settings, setSettings] = useState<Settings>(defaults);
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const value = JSON.parse(saved) as Partial<Settings>;

        setSettings({
          font: clamp(Number(value.font) || 100),
          zoom: clamp(Number(value.zoom) || 100),
          contrast: value.contrast === true,
          grayscale: value.grayscale === true,
          cursor: value.cursor === true,
          images: value.images === true,
        });
      }
    } catch {
      // Storage might be unavailable.
    }

    setReady(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!ready) return;

    const html = document.documentElement;
    const body = document.body;

    html.style.fontSize = `${(16 * settings.font) / 100}px`;
    body.style.zoom = `${settings.zoom}%`;

    html.dataset.a11yContrast = String(settings.contrast);
    html.dataset.a11yGrayscale = String(settings.grayscale);
    html.dataset.a11yCursor = String(settings.cursor);
    html.dataset.a11yImages = String(settings.images);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors.
    }

    return () => {
      html.style.removeProperty("font-size");
      body.style.removeProperty("zoom");

      delete html.dataset.a11yContrast;
      delete html.dataset.a11yGrayscale;
      delete html.dataset.a11yCursor;
      delete html.dataset.a11yImages;
    };
  }, [settings, ready]);

  useEffect(() => {
    if (!settings.images) return;

    function handleImageClick(event: MouseEvent) {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const image = target.closest("img");

      if (!image) return;

      if (image.closest(".pb-a11y") || image.closest("[data-no-image-zoom]")) {
        return;
      }

      if (image.naturalWidth < 100 || image.naturalHeight < 100) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      setPreview({
        src: image.currentSrc || image.src,
        alt: image.alt || "تصویر بزرگ‌شده",
      });
    }

    document.addEventListener("click", handleImageClick, true);

    return () => {
      document.removeEventListener("click", handleImageClick, true);
    };
  }, [settings.images]);

  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;
    if (preview && !dialog.open) {
      dialog.showModal();
    } else if (!preview && dialog.open) {
      dialog.close();
    }
  }, [preview]);

  function update(values: Partial<Settings>) {
    setSettings((previous) => ({
      ...previous,
      ...values,
    }));
  }

  function reset() {
    setSettings(defaults);
  }

  return (
    <div className="pb-a11y" dir="rtl">
      <dialog
        ref={dialogRef}
        className="pb-a11y-dialog"
        aria-labelledby="a11y-title"
        onClose={onClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            onClose();
          }
        }}
      >
        <div className="pb-a11y-panel">
          <header className="pb-a11y-header">
            <div>
              <div className="pb-a11y-heading">
                <Accessibility size={24} />
                <h2 id="a11y-title">تنظیمات دسترس‌پذیری</h2>
              </div>

              <p>نمایش وب‌سایت را متناسب با نیاز خود تنظیم کنید.</p>
            </div>

            <button
              type="button"
              className="pb-a11y-close"
              aria-label="بستن پنجره"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </header>

          <div className="pb-a11y-body">
            <div className="pb-a11y-control">
              <div className="pb-a11y-control-head">
                <span>
                  <CaseUpper size={19} />
                  اندازه فونت
                </span>
                <output>{settings.font}٪</output>
              </div>

              <div className="pb-a11y-stepper">
                <button
                  type="button"
                  aria-label="کوچک کردن فونت"
                  disabled={settings.font <= 80}
                  onClick={() => update({ font: clamp(settings.font - 10) })}
                >
                  −
                </button>

                <div className="pb-a11y-meter">
                  <span
                    style={{
                      width: `${((settings.font - 80) / 70) * 100}%`,
                    }}
                  />
                </div>

                <button
                  type="button"
                  aria-label="بزرگ کردن فونت"
                  disabled={settings.font >= 150}
                  onClick={() => update({ font: clamp(settings.font + 10) })}
                >
                  +
                </button>
              </div>
            </div>

            <div className="pb-a11y-control">
              <div className="pb-a11y-control-head">
                <span>
                  <Search size={19} />
                  بزرگ‌نمایی صفحه
                </span>
                <output>{settings.zoom}٪</output>
              </div>

              <div className="pb-a11y-stepper">
                <button
                  type="button"
                  aria-label="کوچک‌نمایی صفحه"
                  disabled={settings.zoom <= 80}
                  onClick={() => update({ zoom: clamp(settings.zoom - 10) })}
                >
                  −
                </button>

                <div className="pb-a11y-meter">
                  <span
                    style={{
                      width: `${((settings.zoom - 80) / 70) * 100}%`,
                    }}
                  />
                </div>

                <button
                  type="button"
                  aria-label="بزرگ‌نمایی صفحه"
                  disabled={settings.zoom >= 150}
                  onClick={() => update({ zoom: clamp(settings.zoom + 10) })}
                >
                  +
                </button>
              </div>
            </div>

            <div className="pb-a11y-options">
              <Option
                icon={<Contrast size={23} />}
                title="کنتراست بیشتر"
                active={settings.contrast}
                onClick={() => update({ contrast: !settings.contrast })}
              />

              <Option
                icon={<Eye size={23} />}
                title="حالت سیاه‌وسفید"
                active={settings.grayscale}
                onClick={() => update({ grayscale: !settings.grayscale })}
              />

              <Option
                icon={<MousePointer2 size={23} />}
                title="نشانگر بزرگ ماوس"
                active={settings.cursor}
                onClick={() => update({ cursor: !settings.cursor })}
              />

              <Option
                icon={<ImagePlus size={23} />}
                title="بزرگ‌نمایی تصاویر"
                active={settings.images}
                onClick={() => update({ images: !settings.images })}
              />
            </div>

            <p className="pb-a11y-hint">
              با فعال کردن بزرگ‌نمایی تصاویر، روی تصاویر محتوایی سایت کلیک کنید
              تا بزرگ‌تر نمایش داده شوند.
            </p>
          </div>

          <footer className="pb-a11y-footer">
            <button type="button" className="pb-a11y-reset" onClick={reset}>
              <RotateCcw size={17} />
              بازنشانی
            </button>

            <button type="button" className="pb-a11y-apply" onClick={onClose}>
              اعمال و بستن
            </button>
          </footer>
        </div>
      </dialog>

      <dialog
        ref={imageDialogRef}
        className="pb-a11y-image-dialog"
        aria-label="بزرگ‌نمایی تصویر"
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === imageDialogRef.current) {
            imageDialogRef.current?.close();
            setPreview(null);
          }
        }}
      >
        <button
          type="button"
          className="pb-a11y-image-close"
          aria-label="بستن تصویر"
          onClick={() => {
            imageDialogRef.current?.close();
            setPreview(null);
          }}
        >
          <X size={22} />
        </button>

        {preview && <img src={preview.src} alt={preview.alt} />}
      </dialog>
    </div>
  );
}

function Option({
  icon,
  title,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="pb-a11y-option"
      aria-pressed={active}
      onClick={onClick}
    >
      {icon}
      <strong>{title}</strong>
      <span className="pb-a11y-toggle" aria-hidden="true" />
    </button>
  );
}
