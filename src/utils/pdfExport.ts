import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CatalogItem } from '../data/catalogData';

export function generateInvestmentMemo(deal: CatalogItem, calculations: {
  projectedIRR: number;
  netYield: number;
  recommendation: string;
}) {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.setTextColor(16, 185, 129);
  doc.text('Scout.ai', 20, 20);

  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('Investment Memo', 20, 35);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 42);

  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`"${deal.song}" - ${deal.artist}`, 20, 55);

  doc.setFontSize(11);
  doc.text('Investment Overview', 20, 70);

  const overviewData = [
    ['Target Seller', deal.target],
    ['Role', deal.role],
    ['Valuation', `$${(deal.value / 1000000).toFixed(2)}M`],
    ['Total Streams', `${(deal.streams / 1000000000).toFixed(2)}B`],
    ['Available Share', `${deal.share}%`],
    ['Status', deal.status],
  ];

  autoTable(doc, {
    startY: 75,
    head: [['Metric', 'Value']],
    body: overviewData,
    theme: 'grid',
    headStyles: { fillColor: [16, 185, 129] },
  });

  const finalY = (doc as any).lastAutoTable.finalY || 140;

  doc.text('Rights Profile', 20, finalY + 15);

  const rightsData = [
    ['Publisher', deal.publisher],
    ['Writer Share', `${deal.share}%`],
    ['Reversion Date', deal.reversion],
  ];

  autoTable(doc, {
    startY: finalY + 20,
    head: [['Item', 'Details']],
    body: rightsData,
    theme: 'grid',
    headStyles: { fillColor: [16, 185, 129] },
  });

  const finalY2 = (doc as any).lastAutoTable.finalY || 180;

  doc.text('Financial Projections', 20, finalY2 + 15);

  const financialData = [
    ['Projected IRR', `${calculations.projectedIRR.toFixed(2)}%`],
    ['Net Yield', `${calculations.netYield.toFixed(2)}%`],
    ['Recommendation', calculations.recommendation],
  ];

  autoTable(doc, {
    startY: finalY2 + 20,
    head: [['Metric', 'Value']],
    body: financialData,
    theme: 'grid',
    headStyles: { fillColor: [16, 185, 129] },
  });

  const finalY3 = (doc as any).lastAutoTable.finalY || 220;

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('This document is for informational purposes only and does not constitute investment advice.', 20, finalY3 + 15);
  doc.text('Please conduct thorough due diligence before making any investment decisions.', 20, finalY3 + 20);

  doc.save(`Scout-Investment-Memo-${deal.song.replace(/\s+/g, '-')}.pdf`);
}
