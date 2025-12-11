import { useState, useEffect, createContext, useContext } from 'react';

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const API = "https://657499a5b2fbb8f6509c68b4.mockapi.io/api/all/Articles";
  
  useEffect(() => {
    uploadProducts();
  }, []);

  const uploadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(API);
      
      if (!response.ok) 
        throw new Error(`Error HTTP: ${response.status}`);
      
      const data = await response.json();
      setProducts(data);

    } catch (error) {
      console.error("Error al cargar productos:", error);
      setError(error.message || "Error al cargar los productos");

    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product) => {
    try {
      setError(null);

      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const newProduct = await response.json();
      console.log("Producto agregado: ", newProduct);
      
      if (!response.ok) 
        throw new Error(`Error HTTP: ${response.status}`);

      setProducts([...products, newProduct]);

    } catch (error) {
      console.error("Error al agregar:", error);
      const messageError = "Hubo un problema al agregar el producto.";
      setError(messageError);
    }
  };

  const updateProduct = async (product) => {
    try {
      setError(null);

      const response = await fetch(`${API}/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      if (!response.ok) 
        throw new Error(`Error HTTP: ${response.status}`);

      const updatedProduct = await response.json();
      setProducts(products.map(p => 
        p.id === updatedProduct.id ? updatedProduct : p
      ));

    } catch (error) {
      console.error("Error al editar:", error);
      const messageError = "Hubo un problema al editar el producto.";
      setError(messageError);
    }
  };

  const deleteProduct = async (id) => {
    const confirmar = window.confirm("¿Estás seguro de eliminar?");

    if (confirmar) {
      try {
        setError(null);

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE",
          }
        );

        if (!response.ok) 
          throw new Error("Error al eliminar");  

        setProducts(products.filter(p => p.id !== id));
      } 
      catch (error) {
      console.error(error.message);
      const messageError = "Hubo un problema al eliminar el producto.";
      setError(messageError);
      }
    }
  };

  return (
    <ProductsContext.Provider value={{ 
    products,
    loading,
    error, 
    uploadProducts, 
    addProduct, 
    updateProduct, 
    deleteProduct 
    }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProductsContext = () => useContext(ProductsContext);