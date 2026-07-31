import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ScanReport } from '../types';
import { localizeScanReport } from '../data/translations';

export async function exportScanReportPDF(scan: ScanReport, currentLanguage: string): Promise<void> {
  if (!scan) return;

  const loc = localizeScanReport(scan, currentLanguage);
  const isTamil = currentLanguage === 'Tamil';

  // Create an offscreen DOM element styled as a crisp printable A4 document
  const container = document.createElement('div');
  container.id = 'agriscan-pdf-export-node';
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '-9999px';
  container.style.width = '794px'; // Standard A4 width at 96 DPI
  container.style.backgroundColor = '#ffffff';
  container.style.padding = '36px';
  container.style.boxSizing = 'border-box';
  container.style.fontFamily = `'Segoe UI', Roboto, 'Noto Sans Tamil', 'Tamil Sangam MN', -apple-system, sans-serif`;
  container.style.color = '#0f172a';

  container.innerHTML = `
    <div style="border: 2px solid #059669; border-radius: 16px; padding: 24px; background: #ffffff;">
      <!-- Header Bar -->
      <div style="background: linear-gradient(135deg, #064e3b, #047857); margin: -24px -24px 20px -24px; padding: 20px 24px; border-top-left-radius: 14px; border-top-right-radius: 14px; color: #ffffff;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 20px; font-weight: 800; letter-spacing: 0.5px;">AGRISCAN AI - DIAGNOSTIC REPORT</div>
            <div style="font-size: 11px; color: #a7f3d0; margin-top: 4px;">
              ${isTamil ? 'பரிசோதனை தேதி' : 'Scan Date'}: ${loc.createdAt ? new Date(loc.createdAt).toLocaleDateString() : 'N/A'} | ${isTamil ? 'இடம்' : 'Location'}: ${loc.locationName || 'Farm Zone'}
            </div>
          </div>
          <div style="text-align: right; background: rgba(255,255,255,0.15); padding: 6px 12px; border-radius: 8px;">
            <div style="font-size: 10px; font-weight: 700; color: #d1fae5;">${isTamil ? 'அறிக்கை எண்' : 'Report ID'}</div>
            <div style="font-size: 12px; font-weight: 800; color: #ffffff;">#${(loc.id || 'SCAN-101').slice(-8).toUpperCase()}</div>
          </div>
        </div>
      </div>

      <!-- Crop & Severity Title Row -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;">
        <div style="flex: 1;">
          <span style="display: inline-block; font-size: 11px; font-weight: 700; color: #047857; text-transform: uppercase; background: #d1fae5; padding: 4px 10px; border-radius: 6px; margin-bottom: 6px;">
            ${loc.cropName}
          </span>
          <h2 style="font-size: 22px; font-weight: 800; color: #064e3b; margin: 0;">
            ${loc.diseaseName}
          </h2>
        </div>
        <div style="text-align: right; min-width: 150px;">
          <div style="font-size: 11px; font-weight: 700; color: #64748b;">${isTamil ? 'பாதிப்பு நிலை' : 'Severity Level'}</div>
          <div style="font-size: 18px; font-weight: 800; color: ${loc.isHealthy ? '#16a34a' : loc.severity === 'Critical' ? '#dc2626' : '#d97706'};">
            ${loc.isHealthy ? (isTamil ? 'ஆரோக்கியமானது' : 'Healthy') : loc.severity} (${loc.severityPercent || 75}%)
          </div>
          <div style="font-size: 11px; color: #059669; font-weight: 700; margin-top: 2px;">
            ${isTamil ? 'AI துல்லியம்' : 'AI Confidence'}: ${loc.confidencePercent || 94}%
          </div>
        </div>
      </div>

      <!-- Diagnostic Summary Box -->
      <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 14px 18px; margin-bottom: 20px;">
        <div style="font-size: 11px; font-weight: 800; color: #064e3b; text-transform: uppercase; margin-bottom: 4px;">
          ${isTamil ? 'நோயியல் ஆய்வு சுருக்கம்' : 'Diagnostic Summary'}
        </div>
        <p style="font-size: 12px; color: #14532d; line-height: 1.6; margin: 0;">
          ${loc.summary || ''}
        </p>
      </div>

      <!-- Symptoms List -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 13px; font-weight: 800; color: #064e3b; margin-bottom: 8px;">
          ${isTamil ? 'கண்டறியப்பட்ட அறிகுறிகள்' : 'Observed Symptoms'}:
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #334155; line-height: 1.6;">
          ${(loc.symptoms || []).map((s: string) => `<li style="margin-bottom: 4px;">${s}</li>`).join('')}
        </ul>
      </div>

      <!-- Chemical Treatments -->
      <div style="margin-bottom: 18px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 14px 18px;">
        <div style="font-size: 13px; font-weight: 800; color: #92400e; margin-bottom: 8px;">
          ${isTamil ? 'பரிந்துரைக்கப்பட்ட இரசாயன சிகிச்சைகள்' : 'Recommended Chemical Treatments'}:
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #78350f; line-height: 1.6;">
          ${(loc.chemicalTreatments || []).map((ct: string) => `<li style="margin-bottom: 4px;">${ct}</li>`).join('')}
        </ul>
      </div>

      <!-- Organic & Bio Treatments -->
      <div style="margin-bottom: 18px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 14px 18px;">
        <div style="font-size: 13px; font-weight: 800; color: #166534; margin-bottom: 8px;">
          ${isTamil ? 'இயற்கை & உயிரியல் தீர்வுகள்' : 'Organic & Bio-Control Remedies'}:
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #14532d; line-height: 1.6;">
          ${(loc.organicTreatments || []).map((ot: string) => `<li style="margin-bottom: 4px;">${ot}</li>`).join('')}
        </ul>
      </div>

      <!-- Preventive Measures -->
      ${loc.preventiveMeasures && loc.preventiveMeasures.length > 0 ? `
      <div style="margin-bottom: 18px;">
        <div style="font-size: 13px; font-weight: 800; color: #064e3b; margin-bottom: 8px;">
          ${isTamil ? 'முன்னெச்சரிக்கை நடவடிக்கைகள்' : 'Preventive Measures'}:
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #334155; line-height: 1.6;">
          ${loc.preventiveMeasures.map((pm: string) => `<li style="margin-bottom: 4px;">${pm}</li>`).join('')}
        </ul>
      </div>
      ` : ''}

      <!-- Advisory Alert Box -->
      ${loc.consultOfficerAlert ? `
      <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 12px 16px; margin-top: 16px;">
        <div style="font-size: 11px; font-weight: 800; color: #991b1b; text-transform: uppercase; margin-bottom: 4px;">
          ${isTamil ? 'விவசாய அதிகாரி ஆலோசனை' : 'Extension Officer Advisory'}
        </div>
        <p style="font-size: 11px; color: #7f1d1d; margin: 0;">${loc.consultOfficerAlert}</p>
      </div>
      ` : ''}

      <!-- Footer Bar -->
      <div style="margin-top: 24px; padding-top: 12px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #94a3b8;">
        <span>AgriScan AI Precision Agriculture Diagnostic Platform</span>
        <span>Official Field Pathology Record</span>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width / 2, canvas.height / 2]
    });

    pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width / 2, canvas.height / 2);
    pdf.save(`Crop_Report_${loc.cropName.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.pdf`);
  } catch (err) {
    console.error('PDF export error:', err);
  } finally {
    if (document.body.contains(container)) {
      document.body.removeChild(container);
    }
  }
}
