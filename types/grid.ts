export interface GridProperties {
  templateColumns: string;
  templateRows: string;
  gap: number;
  rowGap?: number;
  columnGap?: number;
  autoFlow: 'row' | 'column' | 'dense' | 'row dense' | 'column dense';
  justifyItems: 'start' | 'center' | 'end' | 'stretch';
  alignItems: 'start' | 'center' | 'end' | 'stretch';
  justifyContent: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
  alignContent: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
  itemCount: number;
  itemColor: string;
  showGridLines: boolean;
}

export interface GridItemProperties {
  id: number;
  columnStart?: number;
  columnEnd?: number;
  rowStart?: number;
  rowEnd?: number;
  columnSpan?: number;
  rowSpan?: number;
}

export const defaultGridProperties: GridProperties = {
  templateColumns: 'repeat(3, 1fr)',
  templateRows: 'repeat(3, 100px)',
  gap: 10,
  autoFlow: 'row',
  justifyItems: 'stretch',
  alignItems: 'stretch',
  justifyContent: 'start',
  alignContent: 'start',
  itemCount: 6,
  itemColor: '#3b82f6',
  showGridLines: true,
};
