import { ProductsProvider } from './ProductsContext.jsx';
import { FavoritesProvider } from './FavoritesContext.jsx';
import { NotesProvider } from './NotesContext.jsx';

export default function AppProviders({ children }) {
  return (
    <ProductsProvider>
      <FavoritesProvider>
        <NotesProvider>{children}</NotesProvider>
      </FavoritesProvider>
    </ProductsProvider>
  );
}
