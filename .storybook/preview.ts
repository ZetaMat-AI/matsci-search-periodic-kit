import React from 'react';
import type { Preview } from '@storybook/react-vite';
import { StoryLocaleProvider, type StoryLocale } from '../src/stories/storyI18n';
import '../src/styles/index.css';

const preview: Preview = {
  globalTypes: {
    locale: {
      name: 'Language',
      description: 'Switch Storybook UI and component text language (EN / 中文)',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', right: 'EN', title: 'English' },
          { value: 'zh-CN', right: '中文', title: '简体中文' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: 'en',
  },
  decorators: [
    (Story, context) => {
      const locale: StoryLocale = context.globals.locale === 'zh-CN' ? 'zh-CN' : 'en';
      return React.createElement(
        StoryLocaleProvider,
        { initialLocale: locale, children: React.createElement(Story) }
      );
    },
  ],
  parameters: {
    controls: {
      expanded: true,
    },
    layout: 'fullscreen',
    options: {
      storySort: {
        order: [
          'Overview',
          ['Interactive Playground'],
          'Showcase',
          ['PeriodicTable Reference Style', 'Theming & Tooltips'],
          'Components',
          ['SearchBarWithPeriodicTable', 'SearchBar', 'PeriodicTable'],
        ],
      },
    },
  },
};

export default preview;
