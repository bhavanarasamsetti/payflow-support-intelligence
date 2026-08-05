import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Client } from "@notionhq/client";

dotenv.config();

const app = express();
const notion = new Client({ auth: process.env.NOTION_API_KEY });

app.use(cors());
app.use(express.json());



const PORT = process.env.PORT || 5001;
app.get("/api/tickets", async (req, res) => {
  try {
    const response = await notion.dataSources.query({
      data_source_id: process.env.NOTION_DATABASE_ID,
      page_size: 100,
    });

const tickets = response.results
  .map((page) => ({
    id: page.properties["Ticket ID"]?.title?.[0]?.plain_text ?? "",
    customer: page.properties.Customer?.rich_text?.[0]?.plain_text ?? "",
    subject: page.properties.Subject?.rich_text?.[0]?.plain_text ?? "",
    priority: page.properties.Priority?.select?.name ?? "",
    category: page.properties.Category?.select?.name ?? "",
    team: page.properties["Assigned Team"]?.select?.name ?? "",
    status: page.properties.Status?.status?.name ?? "",
    sentiment: page.properties.Sentiment?.select?.name ?? "",
    escalation: page.properties.Escalate?.checkbox ?? false,
    description: page.properties.Description?.rich_text?.[0]?.plain_text ?? "",
    aiReply: page.properties["AI Draft Reply"]?.rich_text?.[0]?.plain_text ?? "",
    created: page.created_time,
  }))
  .filter((ticket) => ticket.id.trim() !== "");

res.json(tickets);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});