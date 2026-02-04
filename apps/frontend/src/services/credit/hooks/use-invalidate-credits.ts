import { useQueryClient } from '@tanstack/react-query';

export function useInvalidateCredits() {
  const queryClient = useQueryClient();

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ['Credits'] });
    queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
  };

  const invalidateCredit = (creditId: string) => {
    queryClient.invalidateQueries({ queryKey: ['Credit', creditId] });
    queryClient.invalidateQueries({ queryKey: ['Credits'] });
    queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
  };

  const invalidateListAndStats = () => {
    queryClient.invalidateQueries({ queryKey: ['Credits'] });
    queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
  };

  return {
    invalidateAll,
    invalidateCredit,
    invalidateListAndStats,
  };
}
