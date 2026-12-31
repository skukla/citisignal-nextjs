export { StandardFooter as default } from './StandardFooter';

export { FooterRoot } from './FooterRoot';
export { FooterLogo } from './FooterLogo';
export { FooterSocialLinks } from './FooterSocialLinks';
export { FooterLinkGroup } from './FooterLinkGroup';
export { FooterBottom } from './FooterBottom';

import { FooterRoot } from './FooterRoot';
import { FooterLogo } from './FooterLogo';
import { FooterSocialLinks } from './FooterSocialLinks';
import { FooterLinkGroup } from './FooterLinkGroup';
import { FooterBottom } from './FooterBottom';

export interface FooterComponent {
  Root: typeof FooterRoot;
  Logo: typeof FooterLogo;
  SocialLinks: typeof FooterSocialLinks;
  LinkGroup: typeof FooterLinkGroup;
  Bottom: typeof FooterBottom;
}

export const Footer: FooterComponent = {
  Root: FooterRoot,
  Logo: FooterLogo,
  SocialLinks: FooterSocialLinks,
  LinkGroup: FooterLinkGroup,
  Bottom: FooterBottom,
};
