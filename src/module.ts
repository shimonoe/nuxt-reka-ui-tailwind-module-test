import { addComponentsDir, createResolver, defineNuxtModule } from '@nuxt/kit';

// Module options TypeScript interface definition
export interface ModuleOptions { }

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'my-module',
    configKey: 'myModule',
  },
  // Default configuration options of the Nuxt module
  defaults: {},
  async setup(_options, nuxt) {
    const resolver = createResolver(import.meta.url)

    if (!nuxt.options.modules.includes('reka-ui/nuxt')) {
      nuxt.options.modules.push('reka-ui/nuxt')
    }

    nuxt.hook('vite:extend', async ({ config }) => {
      const tailwindcss = await import('@tailwindcss/vite').then(r => r.default)
      config.plugins ||= []
      config.plugins.push(tailwindcss())
    })

    nuxt.options.css.push(resolver.resolve('./runtime/styles/tailwind.css'));

    // @ts-ignore
    nuxt.options.tailwindcss = {
      cssPath: resolver.resolve('./runtime/styles/tailwind.css'),
      exposeConfig: true,
      viewer: false,
      // @ts-ignore
      ...nuxt.options.tailwindcss,
    }

    // @ts-ignore
    console.log(nuxt.options.tailwindcss)

    addComponentsDir({
      prefix: '',
      path: resolver.resolve('./runtime/components'),
      pathPrefix: false,
      global: true,
      ignore: ['**/__tests__', '**/*.stories.*'],
    })
  },
})
