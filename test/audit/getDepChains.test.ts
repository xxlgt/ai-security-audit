import { getDepChains } from '../getDepChains.ts'

const globalNodeMap: { [key: string]: Parameters<typeof getDepChains>[0] } = {
  A: {
    name: 'A',
    effects: ['B', 'C'],
    severity: 'high',
    isDirect: true,
    via: [],
    range: '*',
    nodes: [],
    fixAvailable: true
  },
  B: {
    name: 'B',
    effects: ['C'],
    severity: 'high',
    isDirect: true,
    via: [],
    range: '*',
    nodes: [],
    fixAvailable: true
  },
  C: {
    name: 'C',
    effects: ['D'],
    severity: 'high',
    isDirect: true,
    via: [],
    range: '*',
    nodes: [],
    fixAvailable: true
  },
  D: {
    name: 'D',
    effects: ['B', 'E'],
    severity: 'high',
    isDirect: true,
    via: [],
    range: '*',
    nodes: [],
    fixAvailable: true
  }, // recursive dependency
  E: {
    name: 'E',
    effects: [],
    severity: 'high',
    isDirect: true,
    via: [],
    range: '*',
    nodes: [],
    fixAvailable: true
  }
}
const node = globalNodeMap['A']
console.log(getDepChains(node, globalNodeMap))
