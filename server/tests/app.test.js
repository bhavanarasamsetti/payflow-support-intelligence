import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../app.js";

test("GET /api/tickets returns mock tickets", async () => {
  const mockTickets = [
    {
      id: "TEST-001",
      properties: {
        "Ticket ID": {
          title: [{ plain_text: "TEST-001" }],
        },
        Customer: {
          rich_text: [{ plain_text: "Test Customer" }],
        },
        Subject: {
          rich_text: [{ plain_text: "Test payment issue" }],
        },
        Priority: {
          select: { name: "P1" },
        },
        Category: {
          select: { name: "Payment Failure" },
        },
        "Assigned Team": {
          select: { name: "Payments Resolution Team" },
        },
        Status: {
          status: { name: "Open" },
        },
        Sentiment: {
          select: { name: "Negative" },
        },
        Escalate: {
          checkbox: true,
        },
        Description: {
          rich_text: [{ plain_text: "This is test data." }],
        },
        "AI Draft Reply": {
          rich_text: [{ plain_text: "This is a test reply." }],
        },
      },
      created_time: "2026-01-01T10:00:00.000Z",
    },
  ];

  const app = createApp({
    queryTickets: async () => mockTickets,
  });

  const server = app.listen(0, "127.0.0.1");

  try {
    await new Promise((resolve) => server.once("listening", resolve));

    const address = server.address();
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/tickets`
    );

    assert.equal(response.status, 200);

    const tickets = await response.json();

    assert.equal(tickets.length, 1);
    assert.equal(tickets[0].id, "TEST-001");
    assert.equal(tickets[0].customer, "Test Customer");
    assert.equal(tickets[0].priority, "P1");
    assert.equal(tickets[0].escalation, true);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
