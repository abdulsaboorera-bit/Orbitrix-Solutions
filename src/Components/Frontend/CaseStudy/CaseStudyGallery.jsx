import React, { useRef, useState } from 'react';
import { websiteCaptures, automationCaptures } from './caseStudyCaptures';
import './CaseStudyGallery.css';

export default function CaseStudyGallery({ project }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [selected, setSelected] = useState(null);
  const website = websiteCaptures[project.slug];
  const automation = automationCaptures[project.slug];
  const images = [];

  if (website) {
    images.push({ src: project.heroImage, label: 'Original website', caption: website.caption, width: website.width, height: website.height });
    if (website.extra) {
      const [name, label, caption, width, height] = website.extra;
      images.push({ src: '/case-studies/' + name + '-current.webp', label, caption, width, height, portrait: height > width });
    }
  }
  if (automation) {
    const [label, caption] = automation;
    images.push({ src: '/case-studies/' + project.slug + '-demo.webp', label, caption });
  }
  if (images.length === 0) return null;

  function enlarge(event, image) {
    opener.current = event.currentTarget;
    setSelected(image);
    dialog.current.showModal();
  }

  return (
    <section id="cs-screens" className="case-gallery" aria-labelledby="cs-screens-title">
      <h2 id="cs-screens-title">{automation ? 'Inside the workflow' : 'Website screenshots'}</h2>
      <div className="case-gallery-grid" data-count={images.length}>
        {images.map((image) => (
          <figure key={image.src} className="case-gallery-image" data-portrait={image.portrait || undefined}>
            <button type="button" onClick={(event) => enlarge(event, image)} aria-label={'Enlarge screenshot: ' + image.label}>
              <img src={image.src} alt={image.label + ' for ' + project.name} width={image.width} height={image.height} loading="lazy" decoding="async" />
            </button>
            <figcaption><strong>{image.label}</strong><span>{image.caption}</span></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="case-gallery-dialog" aria-labelledby="case-gallery-dialog-title"
        onClose={() => { setSelected(null); opener.current?.focus(); }}>
        <div className="case-gallery-dialog-header">
          <h3 id="case-gallery-dialog-title">{selected?.label || 'Screenshot'}</h3>
          <form method="dialog"><button>Close <span aria-hidden="true">×</span></button></form>
        </div>
        {selected && <img src={selected.src} alt={selected.label + ' for ' + project.name} />}
      </dialog>
    </section>
  );
}
