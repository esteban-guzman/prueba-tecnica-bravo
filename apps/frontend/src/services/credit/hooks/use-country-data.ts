import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { countriesApi } from '@/services/countries/api/countries.api';
import { ICountriesGetAllResponse } from '@/services/countries';

export interface CountryOption {
  value: string;
  label: string;
}

export interface UseCountryDataReturn {
  countries: ICountriesGetAllResponse[] | undefined;
  isLoadingCountries: boolean;
  documentTypes: string[] | undefined;
  isLoadingDocumentTypes: boolean;
  currency: string;
  documentTypeLabel: string;
  countryOptions: CountryOption[];
}

export function useCountryData(selectedCountry: string): UseCountryDataReturn {
  const countriesQuery = useQuery({
    queryKey: ['countries'],
    queryFn: () => countriesApi.getAll(),
  });

  const documentTypesQuery = useQuery({
    queryKey: ['documentTypes', selectedCountry],
    queryFn: () => countriesApi.getDocumentTypes(selectedCountry),
    enabled: !!selectedCountry,
  });

  const currency = useMemo(() => {
    const country = countriesQuery.data?.find(
      (c: ICountriesGetAllResponse) => c.code === selectedCountry
    );
    return country?.currency || 'EUR';
  }, [countriesQuery.data, selectedCountry]);

  const documentTypeLabel = useMemo(() => {
    if (!documentTypesQuery.data || documentTypesQuery.data.length === 0)
      return 'Número de Documento';
    const docType = documentTypesQuery.data[0];
    return `${docType} (Número de Documento)`;
  }, [documentTypesQuery.data]);

  const countryOptions = useMemo(() => {
    if (!countriesQuery.data) return [];
    return countriesQuery.data.map((c: ICountriesGetAllResponse) => ({
      value: c.code,
      label: `${c.name}`,
    }));
  }, [countriesQuery.data]);

  return {
    countries: countriesQuery.data,
    isLoadingCountries: countriesQuery.isLoading,
    documentTypes: documentTypesQuery.data,
    isLoadingDocumentTypes: documentTypesQuery.isLoading,
    currency,
    documentTypeLabel,
    countryOptions,
  };
}
