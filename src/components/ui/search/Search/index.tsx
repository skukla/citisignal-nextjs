export { SearchRoot } from './SearchRoot';
export { SearchTrigger } from './SearchTrigger';
export { SearchPanel } from './SearchPanel';
export { SearchInput } from './SearchInput';
export { SearchResults } from './SearchResults';

import { SearchRoot } from './SearchRoot';
import { SearchTrigger } from './SearchTrigger';
import { SearchPanel } from './SearchPanel';
import { SearchInput } from './SearchInput';
import { SearchResults } from './SearchResults';
import type { SearchComponent } from './Search.types';

const Search: SearchComponent = {
  Root: SearchRoot,
  Trigger: SearchTrigger,
  Panel: SearchPanel,
  Input: SearchInput,
  Results: SearchResults,
};

export default Search;

export { useSearchContext } from './SearchRoot';

export { useSearch } from './useSearch';
export { useSearchPanel } from './useSearchPanel';
export { useSearchLogic } from './useSearchLogic';

export type * from './Search.types';
