import { ReadonlyURLSearchParams } from 'next/navigation';

interface PageFilter {
  manufacturer?: string;
  memory?: string[];
  colors?: string[];
  priceMin?: number;
  priceMax?: number;
  onSaleOnly?: boolean;
}

interface ProductFilter extends PageFilter {
  category?: string;
}

interface SortInput {
  attribute?: string;
  direction?: 'ASC' | 'DESC';
}

export function parsePageFilterFromParams(
  searchParams: ReadonlyURLSearchParams
): PageFilter | undefined {
  const filter: PageFilter = {};
  let hasFilters = false;

  const manufacturer = searchParams.get('manufacturer') || searchParams.get('brand');
  if (manufacturer) {
    filter.manufacturer = manufacturer;
    hasFilters = true;
  }

  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  if (minPrice) {
    filter.priceMin = parseFloat(minPrice);
    hasFilters = true;
  }
  if (maxPrice) {
    filter.priceMax = parseFloat(maxPrice);
    hasFilters = true;
  }

  const memory = searchParams.getAll('memory');
  if (memory.length > 0) {
    filter.memory = memory;
    hasFilters = true;
  }

  const colors = searchParams.getAll('color');
  if (colors.length > 0) {
    filter.colors = colors;
    hasFilters = true;
  }

  const onSale = searchParams.get('onSale');
  if (onSale === 'true') {
    filter.onSaleOnly = true;
    hasFilters = true;
  }

  return hasFilters ? filter : undefined;
}

export function parseProductFilterFromParams(
  searchParams: ReadonlyURLSearchParams
): ProductFilter | undefined {
  const pageFilter = parsePageFilterFromParams(searchParams);
  const category = searchParams.get('category');

  if (!pageFilter && !category) {
    return undefined;
  }

  const filter: ProductFilter = pageFilter || {};
  if (category) {
    filter.category = category;
  }

  return filter;
}

export function parseSortFromParams(searchParams: ReadonlyURLSearchParams): SortInput | undefined {
  const sort = searchParams.get('sort');
  if (!sort) return undefined;

  const [attribute, direction] = sort.split('_');

  if (!attribute) return undefined;

  return {
    attribute,
    direction: direction === 'desc' ? 'DESC' : 'ASC',
  };
}

export function buildSearchParamsFromPageFilter(
  filter?: PageFilter,
  sort?: SortInput
): URLSearchParams {
  const params = new URLSearchParams();

  if (filter) {
    if (filter.manufacturer) {
      params.set('manufacturer', filter.manufacturer);
    }

    if (filter.priceMin !== undefined) {
      params.set('minPrice', filter.priceMin.toString());
    }
    if (filter.priceMax !== undefined) {
      params.set('maxPrice', filter.priceMax.toString());
    }

    if (filter.memory) {
      filter.memory.forEach((m) => params.append('memory', m));
    }

    if (filter.colors) {
      filter.colors.forEach((c) => params.append('color', c));
    }

    if (filter.onSaleOnly) {
      params.set('onSale', 'true');
    }
  }

  if (sort) {
    const direction = sort.direction === 'DESC' ? 'desc' : 'asc';
    params.set('sort', `${sort.attribute}_${direction}`);
  }

  return params;
}

export function buildSearchParamsFromProductFilter(
  filter?: ProductFilter,
  sort?: SortInput
): URLSearchParams {
  const params = buildSearchParamsFromPageFilter(filter, sort);

  if (filter?.category) {
    params.set('category', filter.category);
  }

  return params;
}

export function parseFiltersFromURL(
  searchParams: ReadonlyURLSearchParams,
  mode: 'page' | 'product' = 'page'
): (PageFilter | ProductFilter) | undefined {
  const filter: Record<string, unknown> = {};
  let hasFilters = false;

  const manufacturer = searchParams.get('manufacturer') || searchParams.get('brand');
  if (manufacturer) {
    filter.manufacturer = manufacturer;
    hasFilters = true;
  }

  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  if (minPrice) {
    filter.priceMin = parseFloat(minPrice);
    hasFilters = true;
  }
  if (maxPrice) {
    filter.priceMax = parseFloat(maxPrice);
    hasFilters = true;
  }

  const memory = searchParams.getAll('memory');
  if (memory.length > 0) {
    filter.memory = memory;
    hasFilters = true;
  }

  const colors = searchParams.getAll('color');
  if (colors.length > 0) {
    filter.colors = colors;
    hasFilters = true;
  }

  const onSale = searchParams.get('onSale');
  if (onSale === 'true') {
    filter.onSaleOnly = true;
    hasFilters = true;
  }

  if (mode === 'product') {
    const category = searchParams.get('category');
    if (category) {
      filter.category = category;
      hasFilters = true;
    }
  }

  return hasFilters ? filter : undefined;
}

export function parseSortFromURL(searchParams: ReadonlyURLSearchParams): SortInput | undefined {
  const sortParam = searchParams.get('sort');
  if (!sortParam) return undefined;

  const [attribute, direction] = sortParam.toLowerCase().split('_');

  const attributeMap: Record<string, string> = {
    price: 'PRICE',
    name: 'NAME',
    relevance: 'RELEVANCE',
  };

  const mappedAttribute = attributeMap[attribute];
  if (!mappedAttribute) return undefined;

  return {
    attribute: mappedAttribute,
    direction: direction?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC',
  } as SortInput;
}
