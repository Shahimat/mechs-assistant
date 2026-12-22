import { registry } from '@/features/automation/registry';
import type { UiNode } from '@/automation/types';

// Рекурсивно рендерит IR: type узла → компонент из реестра, children —
// вложенные узлы. Неизвестный тип не роняет дерево — рисуется маркер ошибки
// (мягкая деградация, как и вся граница конфига).
export function BduiRenderer({ node }: { node: UiNode }) {
  const Comp = registry[node.type];
  const children = node.children?.map((child, i) => <BduiRenderer key={i} node={child} />);
  if (!Comp) {
    return <div className="bdui-unknown">Неизвестный компонент: {node.type}</div>;
  }
  return <Comp node={node}>{children}</Comp>;
}
