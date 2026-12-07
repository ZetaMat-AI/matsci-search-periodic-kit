import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'MatSci Search Periodic Kit',
    brandUrl: 'https://github.com/ZetaMat-AI/matsci-search-periodic-kit',
    brandTarget: '_blank',
  }),
});
