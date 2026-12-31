import useSWR from 'swr';
import { graphqlFetcher } from '@/lib/graphql-fetcher';
import GET_PRODUCT_DETAIL from '@/graphql/queries/GetProductDetail.graphql';
import type { ProductDetail } from '@/types/commerce';

export interface ProductDetailResult {
  product: ProductDetail | null;
  loading: boolean;
  error?: Error;
  isValidating: boolean;
}

interface UseProductDetailOptions {
  urlKey: string | null;
}

export function useProductDetail(options: UseProductDetailOptions): ProductDetailResult {
  const { urlKey } = options;

  const key = urlKey ? ['productDetail', urlKey] : null;

  const { data, error, isLoading, isValidating } = useSWR(
    key,
    () => graphqlFetcher(GET_PRODUCT_DETAIL, { urlKey }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 5 * 60 * 1000,
    }
  );

  const product =
    data && typeof data === 'object' && data !== null && 'Citisignal_productDetail' in data
      ? (data as { Citisignal_productDetail?: ProductDetail }).Citisignal_productDetail || null
      : null;

  return {
    product,
    loading: isLoading,
    error,
    isValidating,
  };
}
