export default {
  name: 'greeting',

  entry: './src/index.ts',   // 🔴 THIS IS REQUIRED

  api: {
    root: './src/api',
    importAliasRoot: '@/greeting/api',
  },

  components: [
    {
      id: 'Components',
      root: './src/components',
      importAliasRoot: '@/greeting/components',
    },
  ],

  containers: {
    root: './src/containers',
    importAliasRoot: '@/greeting/containers',
  },
};