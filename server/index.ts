import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json());

const FILE_PATH = "./server/templates.json";

app.get("/api/templates", (req, res) => {
    const templates = JSON.parse(
        fs.readFileSync(FILE_PATH, "utf-8")
    );

    res.json(templates);
});

app.post("/api/templates", (req, res) => {
    const template = req.body;

    const templates = JSON.parse(
        fs.readFileSync(FILE_PATH, "utf-8")
    );

    const existingTemplateIndex = templates.findIndex(
        (item) => item.id === template.id
    );

    if (existingTemplateIndex >= 0) {
        templates[existingTemplateIndex] = template;
    } else {
        templates.push(template);
    }

    fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(templates, null, 2)
    );

    res.json({
        success: true,
    });
});

app.delete("/api/templates/:id", (req, res) => {
    const { id } = req.params;

    const templates = JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));

    const filteredTemplates = templates.filter((template: { id: string }) => template.id !== id);

    fs.writeFileSync(FILE_PATH, JSON.stringify(filteredTemplates, null, 2))

    res.json({ success: true })
})

app.listen(3000, () => {
    console.log("Server running");
});