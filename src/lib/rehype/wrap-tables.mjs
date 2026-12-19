// Wraps every Markdown table in <div class="table-wrap"> so wide tables can
// scroll sideways on small screens while the table itself keeps display: table.
export default function rehypeWrapTables() {
  const visit = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      visit(child);
      if (child.type === 'element' && child.tagName === 'table') {
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: [child],
        };
      }
      return child;
    });
  };
  return (tree) => visit(tree);
}
