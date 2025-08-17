const home = async (req, res) => {
    try {
        res.status(200).send
            (
                "Welcome to the mern web development"
            );
    } catch (error) {
        console.log(error)
    }


}

const register = async (req, res) => {
    try {
        console.log(req.body)
        const data = req.body;
        res.status(200).json({ data })
    }
    catch (error) {
        res.status(400).send({ msg: "Page not found" })
    }
}

module.exports = { home, register };
