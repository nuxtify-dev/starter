export default defineAppConfig({
  nuxtify: {
    // Brand
    brand: {
      name: 'Nuxtify Starter',
      domain: '',
      tagline:
        'The website framework for humans and AI agents.',
      logo: {
        lightUrl: '/img/nuxtify-logo-light.png',
        darkUrl: '/img/nuxtify-logo-dark.png',
        width: 200,
        mobileWidth: 150,
        height: 40,
        mobileHeight: 28,
      },
    },

    // Announcement
    announcement: {
      show: false,
      chipText: '',
      message: 'Meet Nuxtify—the website framework for humans and AI agents.',
      buttonText: 'Get Started',
      buttonUrl: 'https://nuxtify.dev/docs',
    },

    // Navigation
    navigation: {
      primary: [
        {
          text: 'Docs',
          href: 'https://nuxtify.dev/docs',
          openInNew: true,
        },
        {
          text: 'Build with AI',
          href: 'https://nuxtify.dev/docs/getting-started/build-with-ai',
          openInNew: true,
        },
        {
          text: 'Why Nuxtify?',
          href: 'https://nuxtify.dev/why-nuxtify',
          openInNew: true,
        },
      ],

      secondary: [
        {
          text: 'Star on GitHub',
          href: 'https://github.com/nuxtify-dev/starter',
          icon: 'mdi-github',
          openInNew: true,
        },
      ],

      // Footer
      altPrimary: [
        {
          title: 'Resources',
          links: [
            {
              text: 'Why Nuxtify?',
              href: 'https://nuxtify.dev/why-nuxtify',
              openInNew: true,
            },
            {
              text: 'Modules',
              href: 'https://nuxtify.dev/modules',
              openInNew: true,
            },
            {
              text: 'GitHub',
              href: 'https://github.com/nuxtify-dev/starter',
              openInNew: true,
            },
          ],
        },
        {
          title: 'Learn',
          links: [
            {
              text: 'Docs',
              href: 'https://nuxtify.dev/docs',
              openInNew: true,
            },
            {
              text: 'Build with AI',
              href: 'https://nuxtify.dev/docs/getting-started/build-with-ai',
              openInNew: true,
            },
            {
              text: 'Page Blocks',
              href: 'https://nuxtify.dev/docs/guides/content/authoring-and-page-blocks',
              openInNew: true,
            },
          ],
        },
      ],
      altSecondary: [
        { text: 'llms.txt', to: '/llms.txt' },
      ],
    },

    credits: {
      creator: {
        name: 'You',
        domain: '',
      },
      prependText: '© Your Company. Made with ❤️ by',
    },
  },
})
