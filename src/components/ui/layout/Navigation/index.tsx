export { NavigationRoot } from './NavigationRoot';
export { NavigationDesktop } from './NavigationDesktop';
export { NavigationMobile } from './NavigationMobile';
export { NavigationLink } from './NavigationLink';

import { NavigationRoot } from './NavigationRoot';
import { NavigationDesktop } from './NavigationDesktop';
import { NavigationMobile } from './NavigationMobile';
import { NavigationLink } from './NavigationLink';
import type { NavigationComponent } from './Navigation.types';

const Navigation: NavigationComponent = {
  Root: NavigationRoot,
  Desktop: NavigationDesktop,
  Mobile: NavigationMobile,
  Link: NavigationLink,
};

export default Navigation;

export { useNavigationContext } from './NavigationRoot';

export { useNavigation } from './useNavigation';

export type * from './Navigation.types';
