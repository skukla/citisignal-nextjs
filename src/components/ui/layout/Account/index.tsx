export { AccountRoot } from './AccountRoot';
export { AccountIcon } from './AccountIcon';
export { AccountPanel } from './AccountPanel';
export { AccountMenu } from './AccountMenu';
export { AccountProfile } from './AccountProfile';

import { AccountRoot } from './AccountRoot';
import { AccountIcon } from './AccountIcon';
import { AccountPanel } from './AccountPanel';
import { AccountMenu } from './AccountMenu';
import { AccountProfile } from './AccountProfile';
import type { AccountComponent } from './Account.types';

const Account: AccountComponent = {
  Root: AccountRoot,
  Icon: AccountIcon,
  Panel: AccountPanel,
  Menu: AccountMenu,
  Profile: AccountProfile,
};

export default Account;

export { useAccountContext, AccountProvider } from './AccountContext';
export { useAuthContext, AuthProvider } from './AuthContext';
export { useAuth } from './useAuth';
