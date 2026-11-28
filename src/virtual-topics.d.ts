declare module 'virtual:topics' {
  /** Every topic parsed from content/*.md at build time (see plugins/topics.ts). */
  const topics: import('./types').TopicRecord[];
  export default topics;
}
