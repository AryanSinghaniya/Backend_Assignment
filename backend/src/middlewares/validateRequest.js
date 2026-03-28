import { ApiError } from "../utils/ApiError.js";

export const validateRequest = (schema) => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params
  });

  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(", ");
    return next(new ApiError(400, message));
  }

  req.validated = result.data;
  next();
};
