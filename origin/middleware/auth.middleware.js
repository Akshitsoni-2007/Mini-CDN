export const verifyCDN = (req, res, next) => {
    const expectedSecret = process.env.ORIGIN_SECRET;
    const providedSecret = req.get("X-CDN-Secret");

    if (!expectedSecret || providedSecret !== expectedSecret) {
        return res.status(403).json({
            message: "Direct origin access forbidden"
        });
    }

    next();
};