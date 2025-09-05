# Reproducer for Pinia+Nuxt layers issue

## Steps

`piniatest` was initialized as `npx nuxi init -t layer piniatest` and one test `useTestStore` composable was created. Information about it added to `HelloWorld` component

1. Check `cd piniatest && npm i && npm run dev` - it starts, opens the page correctly where you can manipulate the store. Works as expected

2. Now go to `mainapp` folder - simple example reusing the layer. Do the same `cd mainapp && npm i && npm run dev`. Open the page in browser

When you try to open it, error message appears:

>`[🍍]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"? See https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help. This will fail in production.`