import { Router } from "express";

import * as productController from "../controllers/productController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createProductSchema,
  listProductsQuerySchema,
  productIdParamsSchema,
  updateProductSchema,
} from "../validators/productValidator";

export const productRoutes = Router();

productRoutes.get(
  "/",
  validateRequest({ query: listProductsQuerySchema }),
  asyncHandler(productController.listProducts),
);

productRoutes.get(
  "/:id",
  validateRequest({ params: productIdParamsSchema }),
  asyncHandler(productController.getProduct),
);

productRoutes.post(
  "/",
  validateRequest({ body: createProductSchema }),
  asyncHandler(productController.createProduct),
);

productRoutes.put(
  "/:id",
  validateRequest({ params: productIdParamsSchema, body: updateProductSchema }),
  asyncHandler(productController.updateProduct),
);

productRoutes.delete(
  "/:id",
  validateRequest({ params: productIdParamsSchema }),
  asyncHandler(productController.deactivateProduct),
);
