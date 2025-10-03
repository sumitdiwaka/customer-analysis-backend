const isAdmin = (req, res, next) => {
    // This middleware should run AFTER verifyToken, so req.user will be available.
    if (req.user && req.user.role === 'admin') {
        // If the user's role is 'admin', proceed to the next function (the controller)
        next();
    } else {
        // If the role is not 'admin', send a 403 Forbidden error.
        res.status(403).send({ message: 'Access denied. Requires admin role.' });
    }
};

module.export = isAdmin();
