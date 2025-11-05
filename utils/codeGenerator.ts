import { GridProperties } from '@/types/grid';

export function generateCSS(props: GridProperties): string {
  return `.grid-container {
  display: grid;
  grid-template-columns: ${props.templateColumns};
  grid-template-rows: ${props.templateRows};
  gap: ${props.gap}px;
  grid-auto-flow: ${props.autoFlow};
  justify-items: ${props.justifyItems};
  align-items: ${props.alignItems};
  justify-content: ${props.justifyContent};
  align-content: ${props.alignContent};
}

.grid-item {
  background-color: ${props.itemColor};
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  color: white;
  font-weight: bold;
}`;
}

export function generateTailwind(props: GridProperties): string {
  const classes: string[] = ['grid'];

  const gapValue = Math.round(props.gap / 4);
  if (gapValue > 0) {
    classes.push(`gap-${gapValue}`);
  }

  if (props.autoFlow.includes('column')) {
    classes.push('grid-flow-col');
  } else if (props.autoFlow.includes('dense')) {
    classes.push('grid-flow-dense');
  }

  const justifyItemsMap: Record<string, string> = {
    start: 'justify-items-start',
    center: 'justify-items-center',
    end: 'justify-items-end',
    stretch: 'justify-items-stretch',
  };
  classes.push(justifyItemsMap[props.justifyItems]);

  const alignItemsMap: Record<string, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };
  classes.push(alignItemsMap[props.alignItems]);

  const justifyContentMap: Record<string, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    'space-between': 'justify-between',
    'space-around': 'justify-around',
    'space-evenly': 'justify-evenly',
    stretch: 'justify-stretch',
  };
  classes.push(justifyContentMap[props.justifyContent]);

  const alignContentMap: Record<string, string> = {
    start: 'content-start',
    center: 'content-center',
    end: 'content-end',
    'space-between': 'content-between',
    'space-around': 'content-around',
    'space-evenly': 'content-evenly',
    stretch: 'content-stretch',
  };
  classes.push(alignContentMap[props.alignContent]);

  if (props.templateColumns.includes('repeat(3')) {
    classes.push('grid-cols-3');
  } else if (props.templateColumns.includes('repeat(4')) {
    classes.push('grid-cols-4');
  } else if (props.templateColumns.includes('repeat(2')) {
    classes.push('grid-cols-2');
  }

  return `<div class="${classes.join(' ')}">
  ${Array.from({ length: props.itemCount }, (_, i) => `  <div class="bg-blue-500 min-h-[50px] flex items-center justify-center rounded text-white font-bold">${i + 1}</div>`).join('\n')}
</div>

<style>
  .custom-grid {
    grid-template-columns: ${props.templateColumns};
    grid-template-rows: ${props.templateRows};
  }
</style>`;
}
