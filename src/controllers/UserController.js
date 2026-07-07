import db from "../models/index.cjs";

class UserController {
    async store(req, res) {
        const { name, email } = req.body;

        const userAlreadyExists = await db.findOne({ where: { email } });

        if (userAlreadyExists) {
            return res.status(400).json({ error: "User already exists" });
        }

        if (!name || !email) {
            return res
                .status(400)
                .json({ error: "Name and email are required" });
        }

        const user = await db.create({ name, email });
        return res.json(user);
    }

    async index(req, res) {
        const users = await db.findAll();
        return res.json(users);
    }

    async show(req, res) {
        const { id } = req.params;
        const user = await db.findByPk(id);
        return res.json(user);
    }

    async update(req, res) {
        const { id } = req.params;
        const { name, email } = req.body;

        const user = await db.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        await user.update({ name, email }, { where: { id } });
        return res.json(user);
    }

    async destroy(req, res) {
        const { id } = req.params;

        const user = await db.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        await user.destroy();
        return res.json({ message: "User deleted successfully" });
    }
}

export default new UserController();
