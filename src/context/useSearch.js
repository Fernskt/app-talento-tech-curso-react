import { useContext } from 'react';
import { SearchContext } from './SearchContext';

export function useSearch() {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearch debe usarse dentro de un <SearchProvider>');
    }
    return context;
}
