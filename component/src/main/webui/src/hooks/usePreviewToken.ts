import { useSearchParams } from 'react-router';

export function usePreviewToken(): string | undefined {
  const [searchParams] = useSearchParams();
  return searchParams.get('previewToken') || undefined;
}
