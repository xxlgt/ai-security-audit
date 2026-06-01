import type { GetDepChainFn } from "../types/npmAuditResult.d.ts";
/**
 * 获取当前节点的所有依赖链 —— 深度优先遍历
 * @param node 查询节点
 * @param globalNodeMap 全局节点映射表
 * @returns 依赖链数组
 * @description 依赖链是从当前节点到根节点的路径数组
 * @example
 * const globalNodeMap = {
 *     A: { name: 'A', effects: ['B', 'C'] },
 *     B: { name: 'B', effects: ['C'] },
 *     C: { name: 'C', effects: ['D'] },
 *     D: { name: 'D', effects: ['B', 'E'] }, // recursive dependency
 *     E: { name: 'E', effects: [] },
 * };
 * const node = globalNodeMap['A'];
 *
 * [
 *     [ 'D', 'C', 'B', 'A' ],
 *     [ 'E', 'D', 'C', 'B', 'A' ],
 *     [ 'B', 'D', 'C', 'A' ],
 *     [ 'E', 'D', 'C', 'A' ]
 * ]
 */
export const getDepChains: GetDepChainFn = (node, globalNodeMap) => {
  // 存储所有找到的依赖链
  const chains: string[][] = [];

  const visited = new Set<string>(); // 当前的 DFS 路径中访问过的节点，防止循环依赖

  const dfs = (currentNode: Parameters<GetDepChainFn>[0]) => {
    if (!currentNode) return;

    // 检查是否形成环
    if (visited.has(currentNode.name)) {
      chains.push([...visited.values()].reverse());
      return;
    }

    // 插入节点
    visited.add(currentNode.name);

    if (!currentNode.effects || currentNode.effects.length === 0) {
      // 没有依赖节点，说明到达终点，记录当前路径
      chains.push([...visited.values()].reverse());
    } else {
      // 遍历处理每个依赖节点
      for (const effect of currentNode.effects) {
        dfs(globalNodeMap[effect] as Parameters<GetDepChainFn>[0]);
      }
    }

    // 回溯，移除当前节点
    visited.delete(currentNode.name);
  };

  dfs(node);

  return chains;
};
