import express from "express";
import { checkProducts } from "../utils/check-products.js";
import * as model_products from "../models/products.model.js";


const getAllProducts = async () => {

  const products = await model_products.getAllProducts();

  const result = checkProducts(products).checkStock().checkDiscount().getResults();

  return result;
};

const getProductById = async (id) => {

  const product = await model_products.getProductById(id);

  const result = checkProducts(product).checkStock().checkDiscount().getResults();
    
  return result;
};

const getProductsByCategory = async (category) => {
  
  const products = await model_products.getProductsByCategory(category);

  const show_products = products.map(product => {

    const { id, category, has_discount, ...rest } = product;

    return rest ;

  });

  return show_products;
}

const getProductGreaterThanPrice = async (price) => {
  return await model_products.getProductsGreaterThanPrice(price);
}

const getProductLessThanPrice = async (price) => {
  return await model_products.getProductsLessThanPrice(price);
}


const addProduct = async (newProduct) => {

  return await model_products.insertProduct(newProduct);

};

const updateProduct = async (id, updatedProduct) => {

  if (!id) {
    throw new Error("Faltan el id del producto");
  }

  return await model_products.updateProduct(id, updatedProduct);
}

const deleteProduct = async (id) => {

  if (!id) {
      throw new Error("Faltan el id del producto");
  } 

  return await model_products.deleteProduct(id);
}


export default { getAllProducts, getProductById, getProductsByCategory, getProductGreaterThanPrice, getProductLessThanPrice, addProduct, updateProduct, deleteProduct };


