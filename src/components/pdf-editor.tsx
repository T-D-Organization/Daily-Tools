"use client";

import { useEffect, useState } from "react";
import { PDFDocument, StandardFonts, rgb, degrees } from "pdf-lib";
import { Download, FilePlus2, RotateCw, Trash2, Type, Upload, Eye } from "lucide-react";

type LoadedPdf = { name: string; bytes: Uint8Array; pageCount: number };

export function PdfEditor() {
  const [pdf, setPdf] = useState<LoadedPdf | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [text, setText] = useState("");
  const [x, setX] = useState("50");
  const [y, setY] = useState("700");
  const [fontSize, setFontSize] = useState("16");
  const [cover, setCover] = useState(true);
  const [coverWidth, setCoverWidth] = useState("180");
  const [coverHeight, setCoverHeight] = useState("26");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const refreshPreview = async (doc: PDFDocument) => {
    const bytes = await doc.save();
    const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
    const nextUrl = URL.createObjectURL(blob);
    setPreviewUrl(old => { if (old) URL.revokeObjectURL(old); return nextUrl; });
    setPdf(old => old ? { ...old, bytes: new Uint8Array(bytes), pageCount: doc.getPageCount() } : old);
  };

  const loadFile = async (file?: File) => {
    if (!file) return;
    setBusy(true); setMessage("");
    try {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) throw new Error("Please select a PDF file.");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = await PDFDocument.load(bytes, { updateMetadata: false });
      setPdf({ name: file.name.replace(/\.pdf$/i, ""), bytes, pageCount: doc.getPageCount() });
      setPageNumber(1);
      await refreshPreview(doc);
      setMessage(`Loaded ${doc.getPageCount()} page(s).`);
    } catch (e) { setMessage(e instanceof Error ? e.message : "Could not open this PDF."); }
    finally { setBusy(false); }
  };

  const edit = async (action: "text" | "rotate" | "delete" | "add") => {
    if (!pdf) return;
    setBusy(true); setMessage("");
    try {
      const doc = await PDFDocument.load(pdf.bytes);
      if (action === "rotate") {
        const page = doc.getPage(pageNumber - 1);
        page.setRotation(degrees((page.getRotation().angle + 90) % 360));
      } else if (action === "delete") {
        if (doc.getPageCount() <= 1) throw new Error("A PDF must contain at least one page.");
        doc.removePage(pageNumber - 1);
        setPageNumber(n => Math.min(n, doc.getPageCount()));
      } else if (action === "add") {
        const current = doc.getPage(pageNumber - 1);
        const size = current.getSize();
        doc.addPage([size.width, size.height]);
        setPageNumber(doc.getPageCount());
      } else {
        if (!text.trim()) throw new Error("Enter the replacement or new text first.");
        const page = doc.getPage(pageNumber - 1);
        const px = Number(x), py = Number(y), fs = Number(fontSize);
        const pageSize = page.getSize();
        if (![px, py, fs].every(Number.isFinite) || fs < 1 || fs > 200 || px < 0 || py < 0 || px > pageSize.width - 1 || py > pageSize.height) {
          throw new Error("Enter valid X/Y coordinates within the page and a font size from 1 to 200.");
        }
        const font = await doc.embedFont(StandardFonts.Helvetica);
        try { font.encodeText(text); }
        catch { throw new Error("The built-in PDF font supports common Latin characters only. Some special or non-Latin characters cannot be embedded."); }
        if (cover) {
          const w = Number(coverWidth), h = Number(coverHeight);
          const coverY = py - h * 0.2;
          if (!(w > 0 && h > 0) || px + w > pageSize.width || coverY < 0 || coverY + h > pageSize.height) {
            throw new Error("The white cover must have positive dimensions and fit inside the selected page.");
          }
          page.drawRectangle({ x: px, y: coverY, width: w, height: h, color: rgb(1, 1, 1), borderWidth: 0 });
        }
        page.drawText(text, { x: px, y: py, size: fs, font, color: rgb(0, 0, 0), maxWidth: Math.max(50, page.getWidth() - px - 20), lineHeight: fs * 1.25 });
      }
      await refreshPreview(doc);
      setMessage(action === "text" ? "Text added to the page. Download to save your changes." : "PDF updated. Download to save your changes.");
    } catch (e) { setMessage(e instanceof Error ? e.message : "Could not edit this PDF."); }
    finally { setBusy(false); }
  };

  const download = () => {
    if (!pdf) return;
    const blob = new Blob([pdf.bytes as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${pdf.name || "document"}-edited.pdf`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  return <section className="pdf-editor">
    <div className="pdf-editor-intro"><strong>PDF Editor</strong><p>Open a PDF, make page changes, add text or visually cover and replace existing text, then download your edited file. Processing stays in this browser.</p></div>
    <label className="file-drop pdf-editor-upload"><Upload size={20}/><span>{pdf ? "Choose another PDF" : "Choose a PDF file" }<small>{pdf ? pdf.name : "PDF files · processed locally"}</small></span><input type="file" accept="application/pdf,.pdf" onChange={e => loadFile(e.target.files?.[0])}/></label>
    {pdf && <>
      <div className="pdf-editor-toolbar">
        <label>Page <input className="workbench-input" type="number" min="1" max={pdf.pageCount} value={pageNumber} onChange={e => setPageNumber(Math.max(1, Math.min(pdf.pageCount, Number(e.target.value) || 1)))}/><span>of {pdf.pageCount}</span></label>
        <button className="button-secondary" disabled={busy} onClick={() => edit("rotate")}><RotateCw size={15}/> Rotate page</button>
        <button className="button-secondary" disabled={busy} onClick={() => edit("add")}><FilePlus2 size={15}/> Add blank page</button>
        <button className="button-secondary" disabled={busy || pdf.pageCount <= 1} onClick={() => edit("delete")}><Trash2 size={15}/> Delete page</button>
      </div>
      <div className="pdf-editor-preview"><div className="pdf-editor-preview-head"><Eye size={15}/> PDF preview <span>Page {pageNumber} of {pdf.pageCount}</span></div><iframe title={`PDF preview, page ${pageNumber}`} src={`${previewUrl}#page=${pageNumber}`} /></div>
      <div className="pdf-editor-text-panel">
        <h3><Type size={17}/> Add or visually replace text</h3>
        <p>Enter the text and its position in PDF points. Coordinates start at the bottom-left of the page. For replacement, enable the white cover and set its size to cover the old text.</p>
        <label className="workbench-label">New or replacement text<textarea className="workbench-textarea" rows={3} value={text} onChange={e => setText(e.target.value)} placeholder="Type replacement text here..."/></label>
        <div className="pdf-editor-fields">
          <label className="workbench-label">X position<input className="workbench-input" type="number" value={x} onChange={e => setX(e.target.value)}/></label>
          <label className="workbench-label">Y position<input className="workbench-input" type="number" value={y} onChange={e => setY(e.target.value)}/></label>
          <label className="workbench-label">Font size<input className="workbench-input" type="number" min="1" max="200" value={fontSize} onChange={e => setFontSize(e.target.value)}/></label>
        </div>
        <label className="pdf-editor-check"><input type="checkbox" checked={cover} onChange={e => setCover(e.target.checked)}/> Cover existing content first (white rectangle)</label>
        {cover && <div className="pdf-editor-fields"><label className="workbench-label">Cover width<input className="workbench-input" type="number" min="1" value={coverWidth} onChange={e => setCoverWidth(e.target.value)}/></label><label className="workbench-label">Cover height<input className="workbench-input" type="number" min="1" value={coverHeight} onChange={e => setCoverHeight(e.target.value)}/></label></div>}
        <button className="button-primary" disabled={busy} onClick={() => edit("text")}><Type size={15}/>{busy ? "Applying…" : "Apply text to page"}</button>
      </div>
      <button className="button-primary pdf-editor-download" disabled={busy} onClick={download}><Download size={16}/> Download edited PDF</button>
    </>}
    {message && <p className="pdf-editor-message" role="status" aria-live="polite">{message}</p>}
    <p className="privacy-hint">Privacy: the selected PDF is processed locally in your browser and is not uploaded to DailyTools.</p>
  </section>;
}
