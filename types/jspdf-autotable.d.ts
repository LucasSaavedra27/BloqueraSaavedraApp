// Tipos específicos para jspdf-autotable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: AutoTableOptions) => jsPDF;
  }
}

declare module 'jspdf-autotable' {
  interface AutoTableOptions {
    head?: (string | number)[][];
    body?: (string | number | { content: string; styles?: CellStyles })[][];
    columns?: ColumnOptions[];
    startY?: number;
    styles?: TableStyles;
    headStyles?: CellStyles;
    bodyStyles?: CellStyles;
    alternateRowStyles?: CellStyles;
    columnStyles?: { [key: string]: CellStyles };
    margin?: MarginOptions;
    theme?: 'striped' | 'grid' | 'plain';
    showHead?: 'everyPage' | 'firstPage' | 'never';
    showFoot?: 'everyPage' | 'lastPage' | 'never';
    useCss?: boolean;
    includeHiddenHtml?: boolean;
    html?: string | HTMLTableElement;
    foot?: (string | number)[][];
    footStyles?: CellStyles;
    tableLineColor?: Color;
    tableLineWidth?: number;
    tableId?: string;
  }

  interface ColumnOptions {
    header?: string;
    dataKey?: string;
    key?: string;
  }

  interface TableStyles {
    font?: string;
    fontStyle?: 'normal' | 'bold' | 'italic' | 'bolditalic';
    fontSize?: number;
    cellPadding?: number | MarginPadding;
    lineColor?: Color;
    lineWidth?: number;
    fillColor?: Color;
    textColor?: Color;
    halign?: 'left' | 'center' | 'right';
    valign?: 'top' | 'middle' | 'bottom';
    cellWidth?: 'auto' | 'wrap' | number;
    minCellHeight?: number;
    minCellWidth?: number;
    overflow?: 'linebreak' | 'ellipsize' | 'visible' | 'hidden';
  }

  interface CellStyles extends TableStyles {
    rowHeight?: number;
  }

  interface MarginOptions {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
    horizontal?: number;
    vertical?: number;
  }

  interface MarginPadding {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  }

  type Color = string | [number, number, number] | { r: number; g: number; b: number };
}

// Hacer disponible el tipo globalmente
declare global {
  type AutoTableOptions = import('jspdf-autotable').AutoTableOptions;
}
