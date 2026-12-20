export const status = (req, res) => {
    return res.json({
        server: "cdn",
        status: "running"
    });
};

export const healthCheck = (req, res) => {
    return res.send("mini cdn server is running");
};