import { StyleSheet } from '@react-pdf/renderer';
import { fontFamily } from './fonts.js';

// Match the dimensions of the original A4 PDF, in points.
export const pageSize = { width: 595.276, height: 841.89 };
const bodySize = 9.96264;
const indent = 14.944;
const lineHeight = '11.955pt';

export const styles = StyleSheet.create({
  page: {
    paddingTop: 28.89,
    paddingHorizontal: 28.8,
    paddingBottom: 28.8,
    fontFamily,
    fontSize: bodySize,
    lineHeight,
    color: '#000000',
  },
  title: { fontSize: 17.2154, lineHeight: '20pt', fontWeight: 700 },
  role: { fontSize: bodySize, fontWeight: 400, fontStyle: 'italic' },
  contact: { marginTop: 0.11 },
  contactSeparator: { letterSpacing: 0.16 },
  link: { color: '#262666', textDecoration: 'none' },
  bold: { fontWeight: 700 },
  rule: {
    borderTopWidth: 0.398,
    borderTopColor: '#000000',
    marginTop: 8.1,
    marginBottom: 9.75,
  },
  firstRule: { marginTop: 7.06 },
  experienceRule: { marginTop: 7.95, marginBottom: 9.08 },
  sectionHeading: { fontSize: 11.9552, lineHeight: '14pt', fontWeight: 700, marginBottom: 3.05 },
  bulletRow: { flexDirection: 'row' },
  bulletMarker: { width: 10.56 },
  bulletText: { flex: 1, textAlign: 'justify' },
  sectionList: { marginLeft: 4.384, rowGap: 2.075 },
  tightHighlightLine: { letterSpacing: -0.12 },
  experience: { marginLeft: indent },
  entry: { marginBottom: 4.07 },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between' },
  company: { fontSize: 10.9589, lineHeight, top: -0.725 },
  smallCaps: { fontFeatureSettings: ['smcp'] },
  positionTitle: { fontWeight: 700, top: 0.13 },
  position: { marginLeft: indent },
  italic: { fontStyle: 'italic' },
  dateApostrophe: { letterSpacing: -0.96 },
  description: { marginLeft: indent * 2 },
  paragraph: { textAlign: 'justify' },
  denseLine: { letterSpacing: -0.18 },
  narrowLine: { letterSpacing: -0.105, marginRight: -1.8 },
  achievements: { marginLeft: 6.38, marginRight: -1.8 },
  tightAchievement: { letterSpacing: -0.13 },
  previousExperience: { marginTop: 3.98 },
  previousEntry: { marginBottom: 2.075 },
  footer: { marginTop: 4.2, textAlign: 'center', fontStyle: 'italic' },
});
