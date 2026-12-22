import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

export async function downloadPdf(element, filename = "notexa-notes") {
  if (!element) return;

  const dataUrl = await toPng(element, {
    backgroundColor: "#ffffff",
    pixelRatio: 2,
    cacheBust: true,
    filter: (node) => {
      if (node?.dataset?.html2canvasIgnore === "true") {
        return false;
      }
      return true;
    },
  });

  const img = new Image();
  img.src = dataUrl;
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
  });

  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 8;
  const contentWidth = pageWidth - margin * 2;
  const contentHeight = (img.height * contentWidth) / img.width;

  let heightLeft = contentHeight;
  let position = margin;

  pdf.addImage(dataUrl, "PNG", margin, position, contentWidth, contentHeight);
  heightLeft -= pageHeight - margin * 2;

  while (heightLeft > 0) {
    position = heightLeft - contentHeight + margin;
    pdf.addPage();
    pdf.addImage(dataUrl, "PNG", margin, position, contentWidth, contentHeight);
    heightLeft -= pageHeight - margin * 2;
  }

  const safeName = filename.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
  pdf.save(`${safeName || "notexa-notes"}.pdf`);
}
