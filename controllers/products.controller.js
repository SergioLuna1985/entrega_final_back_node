import express from "express";
import productsServices from "../services/products.services.js";


export const getAllProducts = async (req, res) => {
    res.status(200).json(await productsServices.getAllProducts());
}

export const getProduct = async (req, res) => {
    const { id } = req.params;
    res.status(200).json(await productsServices.getProductById(id));
}

export const getProductsByCategory = async (req, res) => {
  const { categoryId } = req.params;
  res.status(200).json(await productsServices.getProductsByCategory(categoryId));
}

export const getProductGreaterThanPrice = async (req, res) => {
  const { price } = req.params;
  res.status(200).json(await productsServices.getProductGreaterThanPrice(parseFloat(price)));
}

export const getProductLessThanPrice = async (req, res) => {
  const { price } = req.params;
  res.status(200).json(await productsServices.getProductLessThanPrice(parseFloat(price)));
}

export const addProduct = async (req, res) => {
  const newProduct = req.body;

  const json_example = {
    "name": "nombre del producto",
    "price": "precio del producto",
    "category": "categoría del producto",
    "description": "descripción del producto",
    "stock": "stock del producto",
    "has_discount": "true o false, por defecto es false",
    "discount": "descuento del producto, por defecto es 0 y está expresado en porcentaje"
  }

  if (!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.description || !newProduct.stock) {
    return res.status(400).json({ error: "Faltan campos requeridos: name, price, category, description, stock, has_discount es opcional y por defecto es false, discount es opcional y por defecto es 0", ejemplo_de_json_a_enviar: json_example });
  }

  if (newProduct.name.length < 3) {
    return res.status(400).json({ error: "El nombre del producto debe tener al menos 3 caracteres" });
  }

  if (parseInt(newProduct.price) <= 0) {
    return res.status(400).json({ error: "El precio del producto debe ser mayor a 0" });
  }

  if (parseInt(newProduct.stock) <= 0) {
    return res.status(400).json({ error: "El stock del producto no puede ser negativo" });
  }

  if (newProduct.category.length < 4) {
    return res.status(400).json({ error: "La categoría del producto debe tener al menos 4 caracteres" });
  }

  if (newProduct.description.length < 10) {
    return res.status(400).json({ error: "La descripción del producto debe tener al menos 10 caracteres" });
  }

  if ( !newProduct.has_discount ) {
    newProduct.has_discount = false;
  }

  if ( !newProduct.discount ) {
    newProduct.discount = 0;
  }

  try {
    const addedProduct = await productsServices.addProduct(newProduct);
    res.status(201).json(addedProduct);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateProduct = async (req, res) => {

  const id = req.params.id;
  const updatedProduct = req.body;  

  
  const json_example = {
    "name": "nombre del producto",
    "price": "precio del producto",
    "category": "categoría del producto",
    "description": "descripción del producto",
    "stock": "stock del producto",
    "has_discount": "true o false, por defecto es false",
    "discount": "descuento del producto, por defecto es 0 y está expresado en porcentaje"
  }

  if (!updateProduct.name || !updateProduct.price || !updateProduct.category || !updateProduct.description || !updateProduct.stock) {
    return res.status(400).json({ error: "Faltan campos requeridos: name, price, category, description, stock, has_discount es opcional y por defecto es false, discount es opcional y por defecto es 0", ejemplo_de_json_a_enviar: json_example });
  }

  if (updateProduct.name.length < 3) {
    return res.status(400).json({ error: "El nombre del producto debe tener al menos 3 caracteres" });
  }

  if (parseInt(updateProduct.price) <= 0) {
    return res.status(400).json({ error: "El precio del producto debe ser mayor a 0" });
  }

  if (parseInt(updateProduct.stock) <= 0) {
    return res.status(400).json({ error: "El stock del producto no puede ser negativo" });
  }

  if (updateProduct.category.length < 4) {
    return res.status(400).json({ error: "La categoría del producto debe tener al menos 4 caracteres" });
  }

  if (updateProduct.description.length < 10) {
    return res.status(400).json({ error: "La descripción del producto debe tener al menos 10 caracteres" });
  }

 
  try {
    const updated = await productsServices.updateProduct(id, updatedProduct);
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export const deleteProduct = async (req, res) => {
  const id = req.params.id;

  try {
    const deleted = await productsServices.deleteProduct(id);
    res.status(200).json(deleted);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
    
}