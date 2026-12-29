type MdNode = { type: string; value?: string; children?: MdNode[] };

// 本文中の改行（Enter1回）を、表示上も行替えとして扱うための小さな部品
export function remarkSoftBreaks() {
  return (tree: unknown) => {
    const walk = (node: MdNode) => {
      if (!node.children) return;

      const next: MdNode[] = [];
      for (const child of node.children) {
        if (child.type === "text" && child.value && child.value.includes("\n")) {
          child.value.split("\n").forEach((part, i) => {
            if (i > 0) next.push({ type: "break" });
            if (part) next.push({ type: "text", value: part });
          });
        } else {
          walk(child);
          next.push(child);
        }
      }
      node.children = next;
    };

    walk(tree as MdNode);
  };
}
