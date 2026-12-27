import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'frontend-dist/**/*',
      'node_modules/**/*',
      'public/**/*',
      'server.bundle.mjs',
    ],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
