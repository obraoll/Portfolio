"""Inspect tableau de synthese xlsx."""
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

path = r"c:\Users\smith\Downloads\Tableau_de_synthese_dylan_Zhang.xlsx"
out = Path(__file__).resolve().parent / "inspect_synthese_out.txt"
lines: list[str] = []

wb = load_workbook(path, data_only=False)
lines.append("SHEETS: " + str(wb.sheetnames))
for name in wb.sheetnames:
    ws = wb[name]
    lines.append("--- " + repr(name) + " ---")
    lines.append(f"max_row {ws.max_row} max_col {ws.max_column}")
    for r in ws.merged_cells.ranges:
        lines.append("  merge " + str(r))
    for row in range(1, min(46, ws.max_row + 1)):
        parts = []
        for col in range(1, min(14, ws.max_column + 1)):
            c = ws.cell(row=row, column=col)
            v = c.value
            if v is not None and str(v).strip() != "":
                parts.append(f"{get_column_letter(col)}{row}={repr(v)[:100]}")
        if parts:
            lines.append(f"R{row}: " + " | ".join(parts))

out.write_text("\n".join(lines), encoding="utf-8")
print("Wrote", out)
