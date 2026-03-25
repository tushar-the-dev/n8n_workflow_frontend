"use client"
import { useRef, useState, useCallback } from "react";
import styles from "./Form.module.css";

export default function Form() {
  const [pageStatus, setPageStatus] = useState("idle");
  const productBriefRef = useRef();
  const visualRef = useRef();

  const [competitors, setCompetitors] = useState([]);
  const [input, setInput] = useState("");
  const [productBriefFiles, setProductBriefFiles] = useState([]);
  const [visualFiles, setVisualFiles] = useState([]);
  const [draggingOver, setDraggingOver] = useState(null); // 'brief' | 'visual' | null
  const [formKey, setFormKey] = useState(0)


  const reset = () => {
  setCompetitors([])
  setInput('')
  setProductBriefFiles([])
  setVisualFiles([])
  setFormKey(k => k + 1)
  setDraggingOver(null)
}

  const addCompetitor = () => {
    if (!input.trim()) return;
    setCompetitors([...competitors, input]);
    setInput("");
  };

  const removeCompetitor = (index) => {
    setCompetitors(competitors.filter((_, i) => i !== index));
  };

  // ── Drag & Drop helpers ──────────────────────────────────────────────────────
  const handleDragOver = (e, zone) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggingOver(zone);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggingOver(null);
  };

  const mergeFiles = (existing, incoming) => {
    const names = new Set(existing.map((f) => f.name));
    return [...existing, ...Array.from(incoming).filter((f) => !names.has(f.name))];
  };

  const handleDropBrief = (e) => {
    e.preventDefault();
    setDraggingOver(null);
    const dropped = e.dataTransfer.files;
    if (dropped.length) setProductBriefFiles((prev) => mergeFiles(prev, dropped));
  };

  const handleDropVisual = (e) => {
    e.preventDefault();
    setDraggingOver(null);
    const dropped = e.dataTransfer.files;
    if (dropped.length) setVisualFiles((prev) => mergeFiles(prev, dropped));
  };

  const handleBriefInput = (e) => {
    setProductBriefFiles((prev) => mergeFiles(prev, e.target.files));
  };

  const handleVisualInput = (e) => {
    setVisualFiles((prev) => mergeFiles(prev, e.target.files));
  };

  const removeBriefFile = (index) =>
    setProductBriefFiles((prev) => prev.filter((_, i) => i !== index));

  const removeVisualFile = (index) =>
    setVisualFiles((prev) => prev.filter((_, i) => i !== index));

  // ── Submit ───────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    formData.append("competitors", JSON.stringify(competitors));
    productBriefFiles.forEach((f) => formData.append("product_brief", f));
    visualFiles.forEach((f) => formData.append("visual_references", f));

    reset();
    const res = await fetch("http://localhost:8000/submit", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    console.log(data);
  };

  if (pageStatus === "done"){
    return (
      <div>
        Done
      </div>
    )
  }

  return (
    <form  key={formKey} className={styles.formContainer} onSubmit={handleSubmit}>
      {/* Project Name */}
      <div className={styles.formBlock}>
        <p className={styles.formLabel}>Project Name</p>
        <div className={styles.formInputBlock}>
          <input type="text" placeholder="e.g. Neo-Brutalist Nexus" name="projectName" required />
        </div>
      </div>

      {/* Product URL */}
      <div className={styles.formBlock}>
        <p className={styles.formLabel}>Product URL</p>
        <div className={styles.formInputBlock}>
          <input type="text" placeholder="https://archivault.com/live" name="productUrl" required />
        </div>
      </div>

      {/* Competitor URLs */}
      <div className={`${styles.formBlock} ${styles.fullSize}`}>
        <p className={styles.formLabel}>Competitor URLs</p>
        <div className={styles.formInputBlock}>
          <input
            type="text"
            placeholder="Add competitor URL and press Enter..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCompetitor())}
          />
          <div className={styles.plusBtn} onClick={addCompetitor}>
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.35416 4.22913H0V3.35416H3.35416V0H4.22913V3.35416H7.58329V4.22913H4.22913V7.58329H3.35416V4.22913Z" fill="#CBCFFF" />
            </svg>
          </div>
        </div>
        <div className={styles.competitorUrlsBlock}>
          {competitors.map((url, i) => (
            <UrlBlock key={i} url={url} onRemove={() => removeCompetitor(i)} />
          ))}
        </div>
      </div>

      {/* Figma URL */}
      <div className={`${styles.formBlock} ${styles.fullSize}`}>
        <p className={styles.formLabel}>Figma URL</p>
        <div className={styles.formInputBlock}>
          <i className={styles.linkIcon}>
            <svg width="19" height="10" viewBox="0 0 19 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.30764 9.07686H4.53843C3.2828 9.07686 2.21248 8.63441 1.32749 7.74952C0.442497 6.86464 0 5.79445 0 4.53897C0 3.28349 0.442497 2.21312 1.32749 1.32787C2.21248 0.442625 3.2828 0 4.53843 0H8.30764V1.49996H4.53843C3.69868 1.49996 2.98234 1.79644 2.38939 2.38939C1.79644 2.98234 1.49996 3.69868 1.49996 4.53843C1.49996 5.37817 1.79644 6.09452 2.38939 6.68747C2.98234 7.28042 3.69868 7.57689 4.53843 7.57689H8.30764V9.07686ZM5.74998 5.28841V3.78845H13.2499V5.28841H5.74998ZM10.6923 9.07686V7.57689H14.4615C15.3012 7.57689 16.0176 7.28042 16.6105 6.68747C17.2035 6.09452 17.5 5.37817 17.5 4.53843C17.5 3.69868 17.2035 2.98234 16.6105 2.38939C16.0176 1.79644 15.3012 1.49996 14.4615 1.49996H10.6923V0H14.4615C15.7171 0 16.7874 0.442444 17.6724 1.32733C18.5574 2.21222 18.9999 3.2824 18.9999 4.53788C18.9999 5.79337 18.5574 6.86373 17.6724 7.74898C16.7874 8.63423 15.7171 9.07686 14.4615 9.07686H10.6923Z" fill="#454652" fillOpacity="0.6" />
            </svg>
          </i>
          <input type="text" placeholder="figma.com/file/..." name="figmaUrl" required />
        </div>
      </div>

      {/* Product Brief — Drag & Drop */}
      <div className={styles.formBlock}>
        <p className={styles.formLabel}>Product Brief</p>
        <div
          className={`${styles.formFileInputBlock} ${draggingOver === "brief" ? styles.dragActive : ""}`}
          onClick={() => productBriefRef.current.click()}
          onDragOver={(e) => handleDragOver(e, "brief")}
          onDragLeave={handleDragLeave}
          onDrop={handleDropBrief}
        >
          <input
            id="productBriefFiles"
            type="file"
            multiple
            ref={productBriefRef}
            onChange={handleBriefInput}
            style={{ display: "none" }}
          />
          <div className={styles.fileLabelWrapper}>
            <div className={styles.fileUploadIconWrapper}>
              <i>
                <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.74998 15.8845H8.24994V11.4499L10.1 13.2999L11.1538 12.2307L7.49996 8.57689L3.84614 12.2307L4.91535 13.2845L6.74998 11.4499V15.8845ZM1.80768 18.9999C1.30255 18.9999 0.874992 18.8249 0.524995 18.4749C0.174998 18.1249 0 17.6974 0 17.1922V1.80768C0 1.30255 0.174998 0.874992 0.524995 0.524995C0.874992 0.174998 1.30255 0 1.80768 0H9.74998L14.9999 5.24995V17.1922C14.9999 17.6974 14.8249 18.1249 14.4749 18.4749C14.1249 18.8249 13.6974 18.9999 13.1922 18.9999H1.80768ZM9 5.99993V1.49996H1.80768C1.73075 1.49996 1.66023 1.53202 1.59612 1.59612C1.53202 1.66023 1.49996 1.73075 1.49996 1.80768V17.1922C1.49996 17.2692 1.53202 17.3397 1.59612 17.4038C1.66023 17.4679 1.73075 17.5 1.80768 17.5H13.1922C13.2692 17.5 13.3397 17.4679 13.4038 17.4038C13.4679 17.3397 13.5 17.2692 13.5 17.1922V5.99993H9Z" fill="#2B3896" />
                </svg>
              </i>
            </div>
            <label className={styles.fileUploadTitle}>
              {draggingOver === "brief" ? "Drop files here" : "Upload brief documents"}
            </label>
            <span className={styles.fileUploadSubtitle}>PDF, DOCX, PNG/JPEG etc.</span>
          </div>
        </div>

        {/* Brief File List */}
        {productBriefFiles.length > 0 && (
          <div className={styles.fileList}>
            {productBriefFiles.map((file, i) => (
              <FileChip key={i} file={file} onRemove={() => removeBriefFile(i)} type="doc" />
            ))}
          </div>
        )}
      </div>

      {/* Visual References — Drag & Drop */}
      <div className={styles.formBlock}>
        <p className={styles.formLabel}>Visual References</p>
        <div
          className={`${styles.formFileInputBlock} ${draggingOver === "visual" ? styles.dragActive : ""}`}
          onClick={() => visualRef.current.click()}
          onDragOver={(e) => handleDragOver(e, "visual")}
          onDragLeave={handleDragLeave}
          onDrop={handleDropVisual}
        >
          <input
            type="file"
            multiple
            ref={visualRef}
            onChange={handleVisualInput}
            accept="image/*"
            style={{ display: "none" }}
          />
          <div className={styles.fileLabelWrapper}>
            <div className={styles.fileUploadIconWrapper}>
              <i>
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.80768 16.9999C1.30255 16.9999 0.874992 16.8249 0.524995 16.4749C0.174998 16.1249 0 15.6974 0 15.1922V1.80768C0 1.30255 0.174998 0.874992 0.524995 0.524995C0.874992 0.174998 1.30255 0 1.80768 0H15.1922C15.6974 0 16.1249 0.174998 16.4749 0.524995C16.8249 0.874992 16.9999 1.30255 16.9999 1.80768V15.1922C16.9999 15.6974 16.8249 16.1249 16.4749 16.4749C16.1249 16.8249 15.6974 16.9999 15.1922 16.9999H1.80768ZM3.25002 13.2499H13.8268L10.5384 8.86537L7.73073 12.5192L5.73075 9.96154L3.25002 13.2499Z" fill="#2B3896" />
                </svg>
              </i>
            </div>
            <p className={styles.fileUploadTitle}>
              {draggingOver === "visual" ? "Drop images here" : "Drag & drop visuals"}
            </p>
            <span className={styles.fileUploadSubtitle}>JPG, PNG, WebP etc.</span>
          </div>
        </div>

        {/* Visual File Previews */}
        {visualFiles.length > 0 && (
          <div className={styles.imagePreviewGrid}>
            {visualFiles.map((file, i) => (
              <ImagePreview key={i} file={file} onRemove={() => removeVisualFile(i)} />
            ))}
          </div>
        )}
      </div>

      {/* Submit */}
      <div className={`${styles.formBlock} ${styles.fullSize}`}>
        <div className={styles.submitBtnWrapper}>
          <button className={styles.submitBtn}>
            <span className={styles.submitBtnText}>Submit Project</span>
            <i>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.1058 6.87495H0V5.62498H10.1058L5.35897 0.878184L6.24997 0L12.4999 6.24997L6.24997 12.4999L5.35897 11.6218L10.1058 6.87495Z" fill="white" />
              </svg>
            </i>
          </button>
        </div>
      </div>
    </form>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

const UrlBlock = ({ url, onRemove }) => (
  <div className={styles.competitorUrlBlock}>
    <p>{url}</p>
    <i onClick={onRemove}>
      <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.52691 6.65382L0 6.12691L2.8 3.32691L0 0.52691L0.52691 0L3.32691 2.8L6.12691 0L6.65382 0.52691L3.85382 3.32691L6.65382 6.12691L6.12691 6.65382L3.32691 3.85382L0.52691 6.65382Z" fill="#51577F" />
      </svg>
    </i>
  </div>
);

/** Shows a doc/pdf chip with name + size */
const FileChip = ({ file, onRemove }) => {
  const sizeLabel = file.size < 1024 * 1024
    ? `${(file.size / 1024).toFixed(1)} KB`
    : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

  return (
    <div className={styles.fileChip}>
      <svg width="12" height="14" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.74998 15.8845H8.24994V11.4499L10.1 13.2999L11.1538 12.2307L7.49996 8.57689L3.84614 12.2307L4.91535 13.2845L6.74998 11.4499V15.8845ZM1.80768 18.9999C1.30255 18.9999 0.874992 18.8249 0.524995 18.4749C0.174998 18.1249 0 17.6974 0 17.1922V1.80768C0 1.30255 0.174998 0.874992 0.524995 0.524995C0.874992 0.174998 1.30255 0 1.80768 0H9.74998L14.9999 5.24995V17.1922C14.9999 17.6974 14.8249 18.1249 14.4749 18.4749C14.1249 18.8249 13.6974 18.9999 13.1922 18.9999H1.80768ZM9 5.99993V1.49996H1.80768C1.73075 1.49996 1.66023 1.53202 1.59612 1.59612C1.53202 1.66023 1.49996 1.73075 1.49996 1.80768V17.1922C1.49996 17.2692 1.53202 17.3397 1.59612 17.4038C1.66023 17.4679 1.73075 17.5 1.80768 17.5H13.1922C13.2692 17.5 13.3397 17.4679 13.4038 17.4038C13.4679 17.3397 13.5 17.2692 13.5 17.1922V5.99993H9Z" fill="#2B3896" />
      </svg>
      <span className={styles.fileChipName}>{file.name}</span>
      <span className={styles.fileChipSize}>{sizeLabel}</span>
      <button type="button" className={styles.fileChipRemove} onClick={onRemove}>
        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.52691 6.65382L0 6.12691L2.8 3.32691L0 0.52691L0.52691 0L3.32691 2.8L6.12691 0L6.65382 0.52691L3.85382 3.32691L6.65382 6.12691L6.12691 6.65382L3.32691 3.85382L0.52691 6.65382Z" fill="#51577F" />
        </svg>
      </button>
    </div>
  );
};

/** Shows an image thumbnail with overlay remove button */
const ImagePreview = ({ file, onRemove }) => {
  const url = URL.createObjectURL(file);
  return (
    <div className={styles.imagePreviewItem}>
      <img src={url} alt={file.name} onLoad={() => URL.revokeObjectURL(url)} />
      <button type="button" className={styles.imagePreviewRemove} onClick={onRemove}>
        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.52691 6.65382L0 6.12691L2.8 3.32691L0 0.52691L0.52691 0L3.32691 2.8L6.12691 0L6.65382 0.52691L3.85382 3.32691L6.65382 6.12691L6.12691 6.65382L3.32691 3.85382L0.52691 6.65382Z" fill="white" />
        </svg>
      </button>
      <span className={styles.imagePreviewName}>{file.name}</span>
    </div>
  );
};