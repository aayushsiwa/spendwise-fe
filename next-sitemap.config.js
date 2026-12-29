/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'http://localhost:5173',
  generateRobotsTxt: true,
  exclude: [
    '/dashboard',
    '/analytics',
    '/budgets',
    '/categories',
    '/transactions',
    '/upload/*',
    '/404',
  ],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: '*',
        disallow: [
          '/dashboard',
          '/analytics',
          '/budgets',
          '/categories',
          '/transactions',
          '/upload/',
        ],
      },
    ],
  },
};
