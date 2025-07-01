import type { RootState } from '@/redux/store';
import { useSelector, useDispatch } from 'react-redux';
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes();
