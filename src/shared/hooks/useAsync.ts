/**
 * Пример custom hook для работы с данными
 * Используется для загрузки, обработки ошибок и управления состоянием
 */

import { useState, useCallback } from 'react';

interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate = true
): UseAsyncState<T> & { execute: () => Promise<void> } {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const [executed, setExecuted] = useState(false);

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }, [asyncFunction]);

  // Автоматический запуск при immediate=true
  if (immediate && !executed) {
    setExecuted(true);
    execute();
  }

  return { ...state, execute };
}
