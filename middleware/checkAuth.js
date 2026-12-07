import HttpError from "./HttpError.js";

const checkAuth = (req, res, next) => {
  try {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    next();
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default checkAuth;
