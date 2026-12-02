import { colors, spacing } from '@/constants/design-tokens';
import { SpecGrid } from './spec-grid';
export { SpecGrid };
export function Table({ columns, rows, empty = 'No data available.' }: { columns: readonly string[]; rows: readonly (readonly string[])[]; empty?: string }) {
  const cell = { padding: spacing.md, textAlign: 'left' as const, borderBottom: `1px solid ${colors.hairline}` };
  return <div style={{ overflowX: 'auto' }}><table style={{ minWidth: Math.max(320, columns.length * 140), width: '100%', borderCollapse: 'collapse', color: colors.body }}><thead><tr>{columns.map((column, index) => <th key={index} scope="col" style={{ ...cell, color: colors.onDark, fontSize: 14, fontWeight: 700, letterSpacing: 1.5 }}>{column}</th>)}</tr></thead><tbody>{rows.length ? rows.map((row, index) => <tr key={index}>{columns.map((_, column) => <td key={column} style={cell}>{row[column] ?? ''}</td>)}</tr>) : <tr><td colSpan={columns.length} style={cell}>{empty}</td></tr>}</tbody></table></div>;
}
