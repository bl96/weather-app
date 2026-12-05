import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch } from '../../../app/hooks';
import { citiesSearched } from '../cities-slice';
import { CitySearchInput, CitySearchOutput, citySearchSchema } from '../schemas/city-search';

export const useCitySearchForm = () => {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CitySearchInput, unknown, CitySearchOutput>({
    resolver: zodResolver(citySearchSchema),
    defaultValues: { query: '' },
  });

  const onSubmit = handleSubmit(({ query }) => {
    dispatch(citiesSearched(query));
    reset();
  });

  return { register, errors, onSubmit };
};
