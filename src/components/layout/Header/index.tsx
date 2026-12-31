export { StandardHeader as default } from './StandardHeader';

export { HeaderRoot } from './HeaderRoot';
export { HeaderTopBar } from './HeaderTopBar';

import { HeaderRoot } from './HeaderRoot';
import { HeaderTopBar } from './HeaderTopBar';

export interface HeaderComponent {
  Root: React.FC<React.ComponentProps<typeof HeaderRoot>>;
  TopBar: React.FC<React.ComponentProps<typeof HeaderTopBar>>;
}

export const Header: HeaderComponent = {
  Root: HeaderRoot,
  TopBar: HeaderTopBar,
};
