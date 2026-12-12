import { APP_BLOG } from 'astrowind:config';

import { passwordGenerator } from '~/data/tools';
import { getBlogPermalink, getHomePermalink, getPermalink } from '~/utils/permalinks';

export const headerData = {
  links: [
    { text: '工具目录', href: getHomePermalink() },
    { text: passwordGenerator.name, href: getPermalink(passwordGenerator.path) },
    ...(APP_BLOG.isEnabled && APP_BLOG.list.isEnabled ? [{ text: '博客', href: getBlogPermalink() }] : []),
  ],
};
